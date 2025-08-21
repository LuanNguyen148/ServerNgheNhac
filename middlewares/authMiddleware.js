const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "my_secret_key";

// Xác thực token chung
function verifyToken(req, res, next) {
  const authHeader = req.header("Authorization");
  if (!authHeader) return res.status(401).json({ msg: "Không có token, từ chối truy cập" });

  const token = authHeader.replace("Bearer ", "");
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // { id, role, iat, exp }
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Token không hợp lệ" });
  }
}

// Chỉ cho admin
function verifyAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (req.user.role === "admin") {
      next();
    } else {
      res.status(403).json({ msg: "Chỉ admin mới có quyền" });
    }
  });
}

module.exports = { verifyToken, verifyAdmin };
