const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET;

// Middleware para verificar el token JWT en el header de autorización
const verifyToken = (req, res, next) => {
    const authHeader = req.header("Authorization");

    // Verifica que la Authorization esté presente y tenga el formato correcto
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            error: true,
            message: "Acceso denegado. Formato de token incorrecto."
        });
    }

    // Extrae el token del header
    const token = authHeader.split(" ")[1];

    try {
        // Verifica y decodifica el token usando el secreto
        const decoded = jwt.verify(token, JWT_SECRET);

        // Adjunta los datos del usuario decodificado al objeto de la solicitud
        req.user = decoded;

        // Continúa al siguiente "paso"
        next();
    } catch (err) {
        // Token inválido o expirado
        return res.status(401).json({
            error: true,
            message: "Token invalido."
        });
    }
};

module.exports = { verifyToken };
