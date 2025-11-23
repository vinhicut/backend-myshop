const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Tạo folder uploads nếu chưa có
const UPLOADS_FOLDER = path.join(__dirname, "../uploads");
if (!fs.existsSync(UPLOADS_FOLDER)) fs.mkdirSync(UPLOADS_FOLDER);

// Cấu hình Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_FOLDER),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// GET tất cả sản phẩm
router.get("/", productController.getProducts);

// POST thêm sản phẩm với file upload
router.post("/", upload.single("image"), productController.addProduct);

// PUT sửa sản phẩm, có thể upload file mới
router.put("/:id", upload.single("image"), productController.updateProduct);

// DELETE xóa sản phẩm
router.delete("/:id", productController.deleteProduct);

module.exports = router;