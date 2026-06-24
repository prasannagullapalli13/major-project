const express = require("express");
const router = express.Router();

// test route
router.get("/", (req, res) => {
  res.send("Complaints API working 🚀");
});

module.exports = router;