import { Error as MongooseError } from 'mongoose';
import { Request, Response, NextFunction } from 'express';

const errorHandler = (error: any, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof MongooseError.ValidationError) {
    res.status(400).json({ message: error.message });
    return;
  }

  if (error.statusCode) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  res.status(500).json({ message: 'Произошла внутренняя ошибка сервера' });
};

export default errorHandler;
