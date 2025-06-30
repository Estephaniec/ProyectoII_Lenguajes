const express = require('express');
const apiRouter = express.Router();
const { verifyToken } = require("./middlewares/auth.middleware"); // Importar el middleware de token

const flightRoutes = require("./routes/flight.route");
const purchaseRoutes = require("./routes/purchase.route");

apiRouter.get("/", (req, res) => {
    return res.send("Bienvenido al api")
});

// Middleware que protege todas las rutas debajo
apiRouter.use(verifyToken);

apiRouter.use("/flights", flightRoutes);
apiRouter.use("/purchase", purchaseRoutes);

module.exports = apiRouter;