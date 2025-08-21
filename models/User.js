const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    default: "Người dùng",
  },
  gender: {
    type: String,
    enum: ["Nam", "Nữ", "Khác"], // ✅ Cho phép "Khác"
    default: "Khác",
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },
  favorites: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Song", // ✅ tham chiếu đến model Song
    },
  ],
});

module.exports = mongoose.model("User", UserSchema);
