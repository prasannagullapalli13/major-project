const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- MONGO DB ---------------- */
mongoose.connect("mongodb://127.0.0.1:27017/module7")
  .then(() => console.log("MongoDB Connected 🚀"))
  .catch(err => console.log(err));

/* ---------------- SCHEMAS ---------------- */
const User = mongoose.model("User", {
  name: String,
  email: String,
  role: { type: String, default: "user" }
});

const Scheme = mongoose.model("Scheme", {
  name: String,
  category: String
});

const Complaint = mongoose.model("Complaint", {
  text: String,
  status: { type: String, default: "Pending" }
});

/* ---------------- USERS API ---------------- */
app.get("/users", async (req, res) => {
  const data = await User.find();
  res.json(data);
});
app.post("/users", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json(user);
});
app.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted" });
});

/* ---------------- SCHEMES API ---------------- */
app.get("/schemes", async (req, res) => {
  const data = await Scheme.find();
  res.json(data);
});

app.post("/schemes", async (req, res) => {
  console.log("REQ BODY:", req.body);

  const newScheme = new Scheme(req.body);
  await newScheme.save();

  res.json(newScheme);
});

app.delete("/schemes/:id", async (req, res) => {
  await Scheme.findByIdAndDelete(req.params.id);
  res.json({ message: "Scheme deleted" });
});

/* ---------------- COMPLAINTS API ---------------- */
app.get("/complaints", async (req, res) => {
  const data = await Complaint.find();
  res.json(data);
});

app.post("/complaints", async (req, res) => {
  const newComplaint = new Complaint(req.body);
  await newComplaint.save();
  res.json(newComplaint);
});

app.put("/complaints/:id", async (req, res) => {
  await Complaint.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Updated" });
});

/* ---------------- SERVER ---------------- */
app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});