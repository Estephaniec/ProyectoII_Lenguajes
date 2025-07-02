const Purchase = require("../models/Purchase");
const Flight = require("../models/Flight");

const purchaseFlight = async (req, res) => {
  try {
    const userId = req.user.id;
    const flightId = req.params.flightId;

    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({ error: true, message: "Vuelo no encontrado" });
    }    

    const purchase = new Purchase({
      user: userId,
      flight: flightId,
      date: new Date(),
    });

    //Validar que el usuario no haya comprado el vuelo antes
    const duplicateFlight = await Purchase.findOne({ user: userId, flight: flightId });
    if (duplicateFlight) {
      return res.status(400).json({ error: true, message: "Ya has comprado este vuelo" });
    }

    await purchase.save();

    res.status(201).json({ message: "Compra realizada con éxito" });
  } catch (error) {
    res.status(500).json({ error: true, message: error.message });
  }
};

const getPurchasesByUser = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const purchases = await Purchase.find({ user: userId })
      .populate("flight") // Trae los datos del vuelo
      .sort({ createdAt: -1 }); // Más recientes primero

    res.json(purchases);
  } catch (error) {
    res.status(500).json({ error: true, message: error.message });
  }
};


module.exports = {
  purchaseFlight,
  getPurchasesByUser
};
