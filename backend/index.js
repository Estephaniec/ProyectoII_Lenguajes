const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // Middleware to parse JSON bodies

app.use(cors()); // Enable CORS for all routes

app.get('/', (req, res) => {
    return res.status(200).send("Hello world");
});

app.use("/users", require("./routes/user.route"))


app.listen(PORT, () => {
    console.log(`API is running on http://localhost:${PORT}`);
});