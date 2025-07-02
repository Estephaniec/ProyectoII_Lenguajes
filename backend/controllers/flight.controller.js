const Flight = require("../models/Flight");

// Buscar todos los vuelos en la base de datos
const getAllFlights = async (req, res) => {
  try {
    // Busca en la colección Flight
    const flights = await Flight.find({});
    // Devuelve la lista de vuelos en formato json
    res.json(flights);
  } catch (error) {
    res.status(500).json({ error: true, message: error.message });
  }
};

module.exports = {
  getAllFlights,
};
