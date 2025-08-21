const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const songRoutes = require("./routes/song");
const userRoutes = require("./routes/user");   // 👈 thêm dòng này

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/songs", songRoutes);
app.use("/api/user", userRoutes);   // 👈 mount route user

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error(err));

app.listen(5000, () => console.log("🚀 Server running on http://localhost:5000"));
