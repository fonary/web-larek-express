import { Request, Response, NextFunction } from 'express';
import product, { Product } from '../models/product';
import {
  InternalServerError,
  BadRequestError,
  ConflictError,
  NotFoundError,
} from '../errors';

const getProduct = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await product.find({});
    const data: {items: Product[], total: number} = {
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
    const newProduct: Product = await product.create({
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

const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedFieldsProduct: Partial<Product> = req.body;
    const updatedProduct = await product.findByIdAndUpdate(
      req.params.id,
      updatedFieldsProduct,
      { runValidators: true, new: true },
    );

    if (!updatedProduct) {
      return next(new NotFoundError('Нет товара по заданному id'));
    }

    res.status(201).send(updatedProduct);
  } catch (error) {
    if (error instanceof Error && error.name === 'ValidationError') {
      return next(new BadRequestError(error.message));
    }
    if (error instanceof Error && error.message.includes('E11000')) {
      return next(new ConflictError('Товар с таким названием уже существует'));
    }
    return next(new InternalServerError('Ошибка сервера'));
  }
  return undefined;
};

const deleteProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const deletedProduct = await product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return next(new NotFoundError('Нет товара по заданному id'));
    }
    const deletedProductResponse = {
      _id: deletedProduct._id,
      title: deletedProduct.title,
      description: deletedProduct.description || '',
      category: deletedProduct.category,
      price: deletedProduct.price || null,
      image: deletedProduct.image.fileName,
    };

    res.status(200).send(deletedProductResponse);
  } catch (error) {
    return next(new InternalServerError('Ошибка сервера'));
  }
  return undefined;
};

export {
  getProduct,
  createNewProduct,
  updateProduct,
  deleteProduct,
};
