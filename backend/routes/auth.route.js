const express = require('express');
const { registerUser, loginStep1, loginStep2 } = require('../controllers/auth.controller');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login-step1', loginStep1);
router.post('/login-step2', loginStep2);

module.exports = router;