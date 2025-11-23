const db = require("../db");
const path = require("path");

// Lấy tất cả sản phẩm
exports.getProducts = (req, res) => {

  let page = parseInt(req.query.page) || 1;        // Trang hiện tại
  let limit = parseInt(req.query.limit) || 10;     // Số sản phẩm mỗi trang
  let offset = (page - 1) * limit;

  // Đếm tổng số sản phẩm
  db.query("SELECT COUNT(*) AS count FROM products", (err, countResult) => {
    if (err) return res.status(500).json({ error: err });

    const total = countResult[0].count;
    const totalPages = Math.ceil(total / limit);

    // Lấy danh sách sản phẩm theo limit + offset + sắp xếp mới nhất
    db.query(
      "SELECT * FROM products ORDER BY id DESC LIMIT ? OFFSET ?",
      [limit, offset],
      (err, results) => {
        if (err) return res.status(500).json({ error: err });

        // Chuẩn hóa URL ảnh
        const products = results.map(product => {
          if (product.image) {
            if (!product.image.startsWith("http")) {
              const cleanPath =
                product.image.startsWith("/") ? product.image : `/${product.image}`;
              product.image = `http://localhost:5000${cleanPath}`;
            }
          } else {
            product.image = null;
          }
          return product;
        });

        res.json({
          products,
          page,
          totalPages,
          total,
        });
      }
    );
  });
};exports.getProducts = (req, res) => {

  let page = parseInt(req.query.page) || 1;        // Trang hiện tại
  let limit = parseInt(req.query.limit) || 10;     // Số sản phẩm mỗi trang
  let offset = (page - 1) * limit;

  // Đếm tổng số sản phẩm
  db.query("SELECT COUNT(*) AS count FROM products", (err, countResult) => {
    if (err) return res.status(500).json({ error: err });

    const total = countResult[0].count;
    const totalPages = Math.ceil(total / limit);

    // Lấy danh sách sản phẩm theo limit + offset + sắp xếp mới nhất
    db.query(
      "SELECT * FROM products ORDER BY id DESC LIMIT ? OFFSET ?",
      [limit, offset],
      (err, results) => {
        if (err) return res.status(500).json({ error: err });

        // Chuẩn hóa URL ảnh
        const products = results.map(product => {
          if (product.image) {
            if (!product.image.startsWith("http")) {
              const cleanPath =
                product.image.startsWith("/") ? product.image : `/${product.image}`;
              product.image = `http://localhost:5000${cleanPath}`;
            }
          } else {
            product.image = null;
          }
          return product;
        });

        res.json({
          products,
          page,
          totalPages,
          total,
        });
      }
    );
  });
};

// Thêm sản phẩm
exports.addProduct = (req, res) => {
    const { name, price, description } = req.body;
    let imageUrl = "";

    if (req.file) {
        // URL để frontend hiển thị
        imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    db.query(
        "INSERT INTO products (name, price, description, image) VALUES (?, ?, ?, ?)",
        [name, price, description, imageUrl],
        (err, result) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Product added", id: result.insertId });
        }
    );
};

// Xóa sản phẩm
exports.deleteProduct = (req, res) => {
    const { id } = req.params;

    db.query("DELETE FROM products WHERE id = ?", [id], (err) => {
        if (err) return res.status(500).json({ err: err });
        res.json({ message: "Deleted" });
    });
};

// Sửa sản phẩm
exports.updateProduct = (req, res) => {
    const { id } = req.params;
    const { name, price, description } = req.body;
    let imageUrl = req.body.image || null;

    // Nếu có file upload mới thì dùng file mới
    if (req.file) {
        imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    db.query(
        "UPDATE products SET name=?, price=?, description=?, image=? WHERE id=?",
        [name, price, description, imageUrl, id],
        (err) => {
            if (err) return res.status(500).json({ error: err });
            res.json({ message: "Product updated" });
        }
    );
};
