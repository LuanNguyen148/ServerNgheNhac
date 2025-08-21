const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");   // 👈 thêm dòng này
const User = require("../models/User");
const { verifyToken } = require("../middlewares/auth");

// Cập nhật thông tin user
router.put("/update", verifyToken, async (req, res) => {
  try {
    const { name, gender, avatar } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ msg: "Không tìm thấy user" });

    if (name) user.name = name;
    if (gender) user.gender = gender;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.json({
      msg: "Cập nhật thành công",
      user: {
        id: user._id,
        name: user.name,
        gender: user.gender,
        avatar: user.avatar,
        email: user.email,
      },
    });
  } catch (err) {
    res.status(500).json({ msg: "Lỗi server", error: err.message });
  }
});

// Lấy danh sách yêu thích
router.get("/favorites", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("favorites");
    res.json(user?.favorites || []);
  } catch (err) {
    res.status(500).json({ msg: "Lỗi server", error: err.message });
  }
});

// Toggle bài hát yêu thích
router.post("/favorite/:id", verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const songId = req.params.id;

    if (!user) return res.status(404).json({ msg: "Không tìm thấy user" });

    if (user.favorites.includes(songId)) {
      user.favorites = user.favorites.filter((id) => id.toString() !== songId);
    } else {
      user.favorites.push(songId);
    }

    await user.save();
    const populated = await user.populate("favorites");
    res.json(populated.favorites);
  } catch (err) {
    res.status(500).json({ msg: "Lỗi server", error: err.message });
  }
});

// Đổi mật khẩu
router.put("/change-password", verifyToken, async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ msg: "Không tìm thấy user" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Mật khẩu cũ không đúng" });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ msg: "Đổi mật khẩu thành công" });
  } catch (err) {
    res.status(500).json({ msg: "Lỗi server", error: err.message });
  }
});

module.exports = router;
