const express = require("express");
const router = express.Router();
const Song = require("../models/Song");
const { verifyAdmin } = require("../middlewares/auth");  // ✅ import đúng function

// 🆕 Thêm bài hát (chỉ admin mới có quyền)
router.post("/", verifyAdmin, async (req, res) => {
  try {
    const { title, artist, cover, audio } = req.body;

    if (!title || !artist || !cover || !audio) {
      return res.status(400).json({ msg: "Thiếu thông tin bài hát" });
    }

    const newSong = new Song({ title, artist, cover, audio });
    await newSong.save();

    res.json({ msg: "Thêm bài hát thành công", song: newSong });
  } catch (err) {
    console.error("❌ Lỗi thêm bài hát:", err);
    res.status(500).json({ msg: "Lỗi server" });
  }
});

// ✅ Lấy danh sách bài hát
router.get("/", async (req, res) => {
  try {
    const songs = await Song.find();
    res.json(songs);
  } catch (err) {
    console.error("❌ Lỗi lấy danh sách bài hát:", err);
    res.status(500).json({ msg: "Lỗi server" });
  }
});
router.delete("/:id", verifyAdmin, async (req, res) => {
  try {
    await Song.findByIdAndDelete(req.params.id);
    res.json({ msg: "Đã xóa bài hát" });
  } catch (err) {
    res.status(500).json({ msg: "Lỗi server khi xóa" });
  }
});
// ✏️ Cập nhật bài hát (admin)
router.put("/:id", verifyAdmin, async (req, res) => {
  try {
    const { title, artist, cover, audio } = req.body;
    const updatedSong = await Song.findByIdAndUpdate(
      req.params.id,
      { title, artist, cover, audio },
      { new: true }
    );
    res.json({ msg: "Cập nhật thành công", song: updatedSong });
  } catch (err) {
    res.status(500).json({ msg: "Lỗi server khi cập nhật" });
  }
});
module.exports = router;
