const express = require("express");
const { purchaseFlight } = require("../controllers/purchase.controller");

const router = express.Router();

router.post("/:flightId", purchaseFlight);

module.exports = router;
