const express = require("express");
const connectDB = require("./dbConnection");

const app = express();

connectDB();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Janamitra Server Running");
});

app.listen(5000, () => {
  console.log("Janamitra Server running on port 5000");
});