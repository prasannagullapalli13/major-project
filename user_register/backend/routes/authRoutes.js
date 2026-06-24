const express = require("express");
const router = express.Router();
const { 
  register, 
  login, 
  forgotPassword, 
  resetPassword 
} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware");

// ==========================================
// 1. PUBLIC AUTHENTICATION ROUTES
// ==========================================
router.post("/register", register);
router.post("/login", login);

// ==========================================
// 2. PASSWORD RECOVERY ROUTES
// ==========================================
// Endpoint to request a password reset link
router.post("/forgot-password", forgotPassword);

// Endpoint to process the actual password update using the token parameter
router.post("/reset-password/:token", resetPassword);

// ==========================================
// 3. PROTECTED ROUTES
// ==========================================
router.get("/dashboard", protect, (req, res) => {
  res.status(200).json({
    message: "Welcome to the Protected Dashboard!",
    userId: req.user, 
  });
});

module.exports = router;