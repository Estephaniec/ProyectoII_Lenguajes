const express = require("express");
const apiRouter = express.Router();
const { validateToken } = require("./middlewares/auth.middleware"); // Importar el middleware de token

const flightRoutes = require("./routes/flight.route");
const purchaseRoutes = require("./routes/purchase.route");

apiRouter.get("/", (req, res) => {
    return res.send("Bienvenido al api")
});

// Middleware que protege todas las rutas debajo
apiRouter.use(validateToken);

apiRouter.use("/flights", flightRoutes);
apiRouter.use("/purchase", purchaseRoutes);

module.exports = apiRouter;