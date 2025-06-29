const express = require("express");
const apiRouter = express.Router();
const { validateToken } = require("./middlewares/authValidation"); // Importar el middleware de token

apiRouter.use("/users", require("./routes/user.route"));

apiRouter.use(validateToken);//después del usuario para permitir registros, dentro de la ruta usuarios se aplica token en algunas rutas

apiRouter.get("/", (req, res) => {
    return res.send("Bienvenido al api")
});


apiRouter.use("/pages", require("./routes/page.route"));
apiRouter.use("/posts", require("./routes/post.route"));
apiRouter.use("/perfiles", require("./routes/perfil.route"));



module.exports = apiRouter;