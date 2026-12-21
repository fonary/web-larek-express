import { Request, Response, NextFunction } from 'express';

const errorHandler = (error: any, _req: Request, res: Response, _next: NextFunction) => {
  if (error.statusCode) {
    res.status(error.statusCode).json({ message: error.message });
    return;
  }

  res.status(500).json({ message: 'Произошла внутренняя ошибка сервера' });
};

export default errorHandler;
