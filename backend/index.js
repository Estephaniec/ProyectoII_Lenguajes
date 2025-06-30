const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectToDatabase = require("./db/config");
const authRoutes = require("./routes/auth.route");
const app = express();
const PORT = process.env.PORT || 3000;
const apiRouter = require("./api.router"); // Llamar el archivo de rutas de la API

connectToDatabase();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.status(200).send("Hello world");
});

/* Importar y ejecutar el job de generación de vuelos
const startFlightJob = require("./jobs/generate-flights");
startFlightJob();*/

// Ruta pública de registro e inicio de sesión
// Se deja el api/ para identificar que es la api pero no tiene middleware
app.use("/api/auth", authRoutes);

// Todas las rutas protegidas van bajo /api
app.use("/api", apiRouter);

app.listen(PORT, () => {
  console.log(`API is running on http://localhost:${PORT}`);
});
