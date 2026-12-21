import { Request, Response, NextFunction } from 'express';
import path from 'path';
import product, { Product } from '../models/product';
import {
  InternalServerError,
  BadRequestError,
  ConflictError,
  NotFoundError,
} from '../errors';
import { copyFile, deleteFile } from '../utils/files';
import { config } from '../config';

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
    const { image } = req.body;

    if (image?.fileName) {
      const fileName = path.basename(image.fileName);
      const sourcePath = path.join(config.uploadPathTemp, image.fileName);
      const destPath = path.join(config.uploadPath, image.fileName);

      copyFile(sourcePath, destPath);

      image.fileName = `/images/${fileName}`;
    }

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
    if (err instanceof Error && err.name === 'ValidationError') {
      return next(new BadRequestError('Ошибка валидации данных при создании товара'));
    }
    return next(new InternalServerError('Ошибка сервера'));
  }
  return undefined;
};

const updateProduct = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const updatedFieldsProduct: Partial<Product> = req.body;
    const currentProduct = await product.findById(req.params.id);

    if (!currentProduct) {
      return next(new NotFoundError('Нет товара по заданному id'));
    }

    if (updatedFieldsProduct.image?.fileName) {
      const fileName = path.basename(updatedFieldsProduct.image.fileName);
      const sourcePath = path.join(config.uploadPathTemp, fileName);
      const destPath = path.join(config.uploadPath, fileName);

      copyFile(sourcePath, destPath);

      updatedFieldsProduct.image.fileName = `/images/${fileName}`;
    }

    const updatedProduct = await product.findByIdAndUpdate(
      req.params.id,
      updatedFieldsProduct,
      { runValidators: true, new: true },
    );

    if (!updatedProduct) {
      return next(new BadRequestError('Ошибка обновления продукта'));
    }

    if (
      updatedProduct.image?.fileName
      && updatedProduct.image.fileName !== currentProduct.image.fileName) {
      const oldImagePath = path.join(config.uploadPath, currentProduct.image.fileName);
      deleteFile(oldImagePath, currentProduct.image.fileName);
    }

    res.status(201).send(updatedProduct);
  } catch (error) {
    if (error instanceof Error) {
      if (error.name === 'ValidationError') {
        return next(new BadRequestError(error.message));
      }
      if (error.message.includes('E11000')) {
        return next(new ConflictError('Товар с таким названием уже существует'));
      }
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

    res.status(200).send(deletedProduct);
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
