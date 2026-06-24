const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto"); // Native Node.js module to generate secure random reset tokens

// ==========================================
// 1. REGISTER USER
// ==========================================
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists in the database (with lowercase conversion)
    let user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      return res.status(400).json({
        message: "User already exists",
      });
    }

    // Hash the password with a salt round of 10
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user instance
    user = new User({
      name,
      email: email.toLowerCase(), // Force conversion to lowercase during save
      password: hashedPassword,
    });

    // Save the user document into MongoDB
    await user.save();

    res.status(201).json({
      message: "Registration Successful",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================================
// 2. LOGIN USER
// ==========================================
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Case-insensitive query using .toLowerCase() transformation logic 
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    // Compare incoming plain-text password with stored hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials",
      });
    }

    // Generate a secure JWT Token assigned to the user ID
    const token = jwt.sign(
      { id: user._id }, 
      "secretkey", 
      { expiresIn: "1d" }
    );

    res.json({
      token,
      message: "Login Successful",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==========================================
// 3. FORGOT PASSWORD
// ==========================================
const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    // Locate the user account via email lookup (with lowercase conversion)
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(404).json({ message: "User with this email does not exist." });
    }

    // Create a raw, unencrypted random token string
    const resetToken = crypto.randomBytes(20).toString("hex");

    // Securely hash the token and save it to the database with a 15-minute lifespan
    user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000; 

    await user.save();

    // Generate the URL that targets the frontend password update form
    const resetUrl = `http://localhost:3000/reset-password/${resetToken}`;

    // Return the link in the API payload response for local development testing
    res.status(200).json({
      message: "Reset link generated successfully (Simulated Email Content)",
      resetUrl: resetUrl,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error during forgot password processing." });
  }
};

// ==========================================
// 4. RESET PASSWORD
// ==========================================
const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  try {
    // Re-hash the parameter token to look up the entry matching the database record
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");

    // Find the user document if the token matches and has not expired yet
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }, 
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired password reset token." });
    }

    // Encrypt the incoming new password choice
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // Wipe out the temporary reset tracking fields from the document
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.status(200).json({ message: "Password updated successfully! You can now log in." });
  } catch (error) {
    res.status(500).json({ message: "Server error during password reset execution." });
  }
};

// ==========================================
// 5. EXPORT MODULES (Strictly kept at the end)
// ==========================================
module.exports = { register, login, forgotPassword, resetPassword };