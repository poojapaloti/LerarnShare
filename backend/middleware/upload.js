
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const dir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(dir, { recursive: true });
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, dir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname).toLowerCase()}`)
});
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = /\.(pdf|doc|docx|ppt|pptx|mp4|txt|png|jpg|jpeg)$/i.test(file.originalname);
    cb(allowed ? null : new Error("Unsupported file type."), allowed);
  }
});
module.exports = upload;
