const Purchase = require("../models/Purchase");
const Flight = require("../models/Flight");

// Registra la compra de un vuelo por parte del usuario
const purchaseFlight = async (req, res) => {
  try {
    const userId = req.user.id;
    const flightId = req.params.flightId;

    // Verifica que el vuelo exista
    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({ error: true, message: "Vuelo no encontrado" });
    }

    // Verifica si el usuario ya compró ese vuelo
    const duplicateFlight = await Purchase.findOne({ user: userId, flight: flightId });
    if (duplicateFlight) {
      return res.status(400).json({ error: true, message: "Ya has comprado este vuelo" });
    }

    // Registra la nueva compra
    const purchase = new Purchase({
      user: userId,
      flight: flightId,
      date: new Date(),
    });

    await purchase.save();

    res.status(201).json({ message: "Compra realizada con éxito" });
  } catch (error) {
    res.status(500).json({ error: true, message: error.message });
  }
};

// Obtiene todas las compras realizadas por el usuario autenticado
const getPurchasesByUser = async (req, res) => {
  try {
    const userId = req.user.id;

    // Busca las compras del usuario, incluye los datos del vuelo y ordena por fecha descendente
    const purchases = await Purchase.find({ user: userId })
      .populate("flight")
      .sort({ createdAt: -1 });

    res.json(purchases);
  } catch (error) {
    res.status(500).json({ error: true, message: error.message });
  }
};

module.exports = {
  purchaseFlight,
  getPurchasesByUser
};
