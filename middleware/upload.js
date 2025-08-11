// Multer: configuration pour upload d'images
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const UPLOAD_DIR = path.join(__dirname, '..', process.env.UPLOAD_DIR || 'public/uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const nomFichier = Date.now() + '-' + Math.round(Math.random() * 1e9) + ext;
    cb(null, nomFichier);
  }
});

const fileFilter = (req, file, cb) => {
  if (/image\/(jpeg|png|webp|gif)/.test(file.mimetype)) cb(null, true);
  else cb(new Error('Format non supporté'), false);
};

module.exports = multer({ storage, fileFilter, limits: { fileSize: 5 * 1024 * 1024 } });
