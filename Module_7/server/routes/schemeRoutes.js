const express = require("express");
const router = express.Router();
const Scheme = require("../models/Scheme");

// test route
router.get("/", (req, res) => {
  res.send("Schemes API working");
});

module.exports = router;