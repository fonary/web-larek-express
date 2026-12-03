import { Request, Response, NextFunction } from 'express';
import product from '../models/product';
import { InternalServerError, BadRequestError, ConflictError } from '../errors';

const getProduct = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await product.find({});
    const data = {
      items: [...products],
      total: products.length,
    };
    res.status(200).send(data);
  } catch (err) {
    return next(new InternalServerError('Ошибка сервера'));
  }
  return undefined;
};

const createNewProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newProduct = await product.create({
      title: req.body.title,
      image: req.body.image,
      category: req.body.category,
      description: req.body.description ?? '',
      price: req.body.price == null ? null : Number(req.body.price),
    });
    res.status(201).send(newProduct);
  } catch (err) {
    if (err instanceof Error && err.message.includes('E11000')) {
      return next(new ConflictError(err.message));
    }
    return next(new BadRequestError('Ошибка валидации данных при создании товара'));
  }
  return undefined;
};

export { getProduct, createNewProduct };
