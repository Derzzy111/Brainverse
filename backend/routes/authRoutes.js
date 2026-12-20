const express = require("express");
const router = express.Router();

const { register, login } = require("../controllers/authController");

// Register student
router.post("/register", register);

// Login student
router.post("/login", login);

module.exports = router;