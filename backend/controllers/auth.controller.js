const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

const generateAccessToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
};

const generateRefreshToken = (user) => {
    return jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    });
};


const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: true, message: "Email already exists" });
        }

        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);

        // 1. Generar secreto OTP único
        const otpSecret = speakeasy.generateSecret({ name: `VuelosApp (${email})` });

        // 2. Crear el usuario con el secreto
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            otpSecret: otpSecret.base32, // guardamos el secreto base32
        });

        await newUser.save();

        // 3. Generar código QR desde el `otpauth_url`
        const qrDataURL = await QRCode.toDataURL(otpSecret.otpauth_url);

        // 4. Enviar el QR al frontend
        return res.status(201).json({ qr: qrDataURL });

    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// Validar credenciales
const loginStep1 = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ error: true, message: "Usuario no encontrado" });
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ error: true, message: "Contraseña inválida" });
  }

  return res.status(200).json({ message: "Credenciales válidas", email });
};

// Validar OTP
const loginStep2 = async (req, res) => {
  const { email, otp } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ error: true, message: "Usuario no encontrado" });
  }

  const verified = speakeasy.totp.verify({
    secret: user.otpSecret,
    encoding: 'base32',
    token: otp,
    window: 1,
  });

  if (!verified) {
    return res.status(400).json({ error: true, message: "Código OTP inválido" });
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  return res.status(200).json({ message: "Login exitoso", accessToken, refreshToken });
};

const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(401).json({ error: "No autorizado: refreshToken faltante" });
        }

        jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, decoded) => {
            if (err) {
                return res.status(403).json({ error: "Refresh token inválido o expirado" });
            }

            const newAccessToken = generateAccessToken({ id: decoded.id });
            console.log("Nuevo accessToken generado");

            return res.status(200).json({ accessToken: newAccessToken });
        });

    } catch (error) {
        console.error("Error en refresh token:", error);
        return res.status(500).json({ error: "Error interno del servidor" });
    }
};

module.exports = {
    registerUser,
    loginStep1,
    loginStep2,
    refreshToken,
};