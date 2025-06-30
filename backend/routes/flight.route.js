const express = require("express");
const { getAllFlights } = require("../controllers/flight.controller");

const router = express.Router();

router.get("/", getAllFlights);

module.exports = router;
