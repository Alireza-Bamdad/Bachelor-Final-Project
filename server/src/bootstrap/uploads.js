// src/bootstrap/uploads.js
import multer from 'multer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// مسیر واحد برای ذخیره‌ی فایل‌ها
export const UPLOAD_DIR = path.join(__dirname, '..', 'uploads');

// اگر فولدر نبود، بساز
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname || '');
    cb(null, `${Date.now()}${ext}`); 
  }
});

export const upload = multer({ storage });
