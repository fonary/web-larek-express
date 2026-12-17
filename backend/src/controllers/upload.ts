import { Request, Response, NextFunction } from 'express';
import { BadRequestError, InternalServerError } from '../errors';

const uploadFile = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) {
      return next(new BadRequestError('Файл не был загружен'));
    }

    const fileName = `/images/${req.file.filename}`;
    const originalName = req.file.originalname;

    return res.status(201).json({
      fileName,
      originalName,
    });
  } catch (error) {
    return next(new InternalServerError('Ошибка сервера'));
  }
};

export default uploadFile;
