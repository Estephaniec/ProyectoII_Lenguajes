const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectToDatabase = require("./db/config");
const authRoutes = require("./routes/auth.route");
const app = express();
const PORT = process.env.PORT || 3000;

connectToDatabase();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
  res.status(200).send("Hello world");
});

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`API is running on http://localhost:${PORT}`);
});
