// src/middleware/upload.js  — multer storage for notice PDFs & applicant photos
const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

function makeStorage(subfolder) {
  return multer.diskStorage({
    destination: (req, file, cb) => cb(null, path.join(__dirname, '..', '..', 'uploads', subfolder)),
    filename: (req, file, cb) => {
      const unique = crypto.randomBytes(8).toString('hex');
      const safeBase = path
        .basename(file.originalname, path.extname(file.originalname))
        .replace(/[^\w\u0980-\u09FF-]+/g, '_')
        .slice(0, 60);
      cb(null, `${Date.now()}_${unique}_${safeBase}${path.extname(file.originalname).toLowerCase()}`);
    },
  });
}

function fileFilter(allowedMimes) {
  return (req, file, cb) => {
    if (allowedMimes.includes(file.mimetype)) return cb(null, true);
    cb(new Error(`Unsupported file type: ${file.mimetype}`));
  };
}

const uploadNoticePdf = multer({
  storage: makeStorage('notices'),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: fileFilter(['application/pdf']),
}).single('pdf');

const uploadPhoto = multer({
  storage: makeStorage('photos'),
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: fileFilter(['image/jpeg', 'image/png']),
}).single('photo');

module.exports = { uploadNoticePdf, uploadPhoto };
