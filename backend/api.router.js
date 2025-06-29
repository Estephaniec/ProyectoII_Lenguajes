const express = require("express");
const apiRouter = express.Router();
const { validateToken } = require("./middlewares/auth.middleware"); // Importar el middleware de token

apiRouter.get("/", (req, res) => {
    return res.send("Bienvenido al api")
});

apiRouter.use(validateToken);
apiRouter.use("/users", require("./routes/user.route"));
apiRouter.use("/pages", require("./routes/page.route"));
apiRouter.use("/posts", require("./routes/post.route"));
apiRouter.use("/perfiles", require("./routes/perfil.route"));



module.exports = apiRouter;