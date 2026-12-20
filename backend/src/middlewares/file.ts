/* global Express */
import multer from 'multer';
import { config } from '../config';
import { BadRequestError } from '../errors';

const fileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback,
) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new BadRequestError('Допустимы только изображения JPEG, PNG, GIF, WebP'));
  }
};

const limits = { fileSize: config.maxFileSizeMb * 1024 * 1024 };

const upload = multer({ dest: config.uploadPathTemp, fileFilter, limits });

export default upload;
