const express = require("express");
const { purchaseFlight, getPurchasesByUser } = require("../controllers/purchase.controller");
const { verifyToken } = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/:flightId", verifyToken, purchaseFlight);
router.get("/history", verifyToken, getPurchasesByUser);

module.exports = router;
