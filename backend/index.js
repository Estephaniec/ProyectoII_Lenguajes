const express = require('express');
const cors = require('cors');
require('dotenv').config();  // Cargar las variables del archivo .env
const { connectToDatabase} = require("./db/config");
const app = express();
const PORT = process.env.PORT || 3000;

connectToDatabase(); // Connect to the database

app.use(express.json()); // Middleware to parse JSON bodies

app.use(cors()); // Enable CORS for all routes

app.get('/', (req, res) => {
    return res.status(200).send("Hello world");
});

app.use("/auth", require("./routes/auth.route"))


app.listen(PORT, () => {
    console.log(`API is running on http://localhost:${PORT}`);
});