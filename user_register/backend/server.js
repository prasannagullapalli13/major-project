const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors"); 
const authRoutes = require("./routes/authRoutes");

const app = express();

// ==========================================
// 1. MIDDLEWARES CONFIGURATION
// ==========================================
app.use(cors()); 

// JSON payload parsing support
app.use(express.json());

// ==========================================
// 2. ROUTES MAPPING
// ==========================================
app.use("/api/auth", authRoutes);

// Base Health Check Route 
app.get("/", (req, res) => {
  res.send("Authentication Server is running successfully... 🚀");
});

// ==========================================
// 3. DATABASE CONNECTION & SERVER START
// ==========================================
const PORT = 5000;
// Local MongoDB URL string 
const MONGO_URI = "mongodb://localhost:27017/auth_project_db"; 

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("✅ Database connected successfully");
    
    app.listen(PORT, () => {
      console.log(`🚀 Server is strictly running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Database connection error: ", err.message);
  });