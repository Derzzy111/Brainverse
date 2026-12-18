const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.json());
app.use("/api/students", studentRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);

connectDB();

app.get("/", (req, res) => {
  res.send("Brainverse Backend is Running! 🚀");
});

const PORT = process.env.PORT || 3456;

app.listen(PORT, () => {
  console.log(`Brainverse server running on port ${PORT}`);
});