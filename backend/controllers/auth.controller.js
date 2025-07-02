const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const speakeasy = require("speakeasy");
const QRCode = require("qrcode");

// Genera un access token JWT usando el ID del usuario
const generateAccessToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN,
    });
};

// Genera un refresh token JWT usando el ID del usuario
const generateRefreshToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, {
        expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
    });
};

// Registro de usuario con generación de secreto OTP y código QR
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Verifica si ya existe un usuario con ese email
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: true, message: "Email already exists" });
        }

        // Hashea la contraseña con bcrypt
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync(password, salt);

        // Genera un secreto único OTP con nombre personalizado
        const otpSecret = speakeasy.generateSecret({ name: `VuelosApp (${email})` });

        // Crea el usuario con el secreto OTP
        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            otpSecret: otpSecret.base32, // Guarda el secreto en formato base32
        });

        await newUser.save();

        // Genera el código QR a partir de la URL OTPAUTH
        const qrDataURL = await QRCode.toDataURL(otpSecret.otpauth_url);

        // Devuelve el QR al frontend para que el usuario lo escanee
        return res.status(201).json({ qr: qrDataURL });

    } catch (error) {
        return res.status(500).json({ error: true, message: error.message });
    }
};

// Primer paso del login: validar email y contraseña
const loginStep1 = async (req, res) => {
    const { email, password } = req.body;

    // Busca al usuario por email
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(404).json({ error: true, message: "Usuario no encontrado" });
    }

    // Compara la contraseña ingresada con la almacenada
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ error: true, message: "Contraseña inválida" });
    }

    // Credenciales válidas, se continúa al paso del OTP
    return res.status(200).json({ message: "Credenciales válidas", email });
};

// Segundo paso del login: validar el código OTP
const loginStep2 = async (req, res) => {
    const { email, otp } = req.body;

    // Busca al usuario por email
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(404).json({ error: true, message: "Usuario no encontrado" });
    }

    // Verifica el código OTP usando el secreto del usuario
    const verified = speakeasy.totp.verify({
        secret: user.otpSecret,
        encoding: 'base32',
        token: otp,
        window: 1, // Permite cierta tolerancia en el tiempo
    });

    if (!verified) {
        return res.status(400).json({ error: true, message: "Código OTP inválido" });
    }

    // OTP válido, se generan los tokens de acceso y refresh
    const accessToken = generateAccessToken(user._id);
    const refreshToken = generateRefreshToken(user._id);

    return res.status(200).json({ message: "Login exitoso", accessToken, refreshToken });
};

// Generación de nuevo access token usando refresh token
const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        // Verifica que se haya enviado el token
        if (!refreshToken) {
            return res.status(401).json({ error: "No autorizado: refreshToken faltante" });
        }

        // Verifica y decodifica el refresh token
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

        // Genera un nuevo access token
        const newAccessToken = generateAccessToken(decoded.id);
        console.log("Nuevo accessToken generado");

        return res.status(200).json({ accessToken: newAccessToken });

    } catch (error) {
        console.error("Error en refresh token:", error);
        return res.status(500).json({ error: "Refresh token inválido o expirado." });
    }
};

module.exports = {
    registerUser,
    loginStep1,
    loginStep2,
    refreshToken,
};
