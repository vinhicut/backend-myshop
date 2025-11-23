const db = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
    const {name, email, password} = req.body;
    const hash = bcrypt.hashSync(password, 10);

    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, hash],(err, result) => {
        if (err) {
            return res.status(400).json({message: "email đã tồn tại"});
        }
        return res.json({message: "Đăng ký thành công"});
    });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  // Kiểm tra thiếu thông tin
  if (!email || !password) {
    return res.status(400).json({ message: "Thiếu email hoặc mật khẩu" });
  }

  // Tìm user theo email
  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error("MySQL Error:", err);
      return res.status(500).json({ message: "Lỗi server" });
    }

    // Không tìm thấy email
    if (results.length === 0) {
      return res.status(400).json({ message: "Email hoặc mật khẩu sai" });
    }

    const user = results[0];

    // So sánh password với bcrypt
    const isMatch = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Email hoặc mật khẩu sai" });
    }

    // Tạo token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    // Trả về dữ liệu giống React đang dùng
    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  });
};
