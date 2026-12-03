import { Request, Response, NextFunction } from 'express';
import { simpleFaker } from '@faker-js/faker';
import product from '../models/product';
import { InternalServerError, BadRequestError } from '../errors';

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { total, items } = req.body as { total: number; items: string[] };

  try {
    const products = await product.find({ _id: { $in: items } }, { price: 1 });
    const productNotFound = new Set(items);
    const productNotBuy: string[] = [];
    let totalCost = 0;

    products.forEach((item) => {
      if (item.price == null) productNotBuy.push(item._id.toString());
      else totalCost += item.price ?? 0;
      productNotFound.delete(item._id.toString());
    });

    const iterToString = (iterable: Iterable<string>): string => [...iterable].join(', ');

    if (productNotFound.size > 0) {
      return next(new BadRequestError(`Товар с id ${iterToString(productNotFound)} не найден`));
    }

    if (productNotBuy.length > 0) {
      return next(new BadRequestError(`Товар с id ${iterToString(productNotBuy)} не продается`));
    }

    if (total !== totalCost) {
      return next(new BadRequestError('Неверная сумма заказа'));
    }

    const orderId = simpleFaker.string.uuid();
    res.status(200).send({ id: orderId, total: totalCost });
  } catch (err) {
    return next(new InternalServerError('Произошла внутренняя ошибка сервера'));
  }
  return undefined;
};

export default createOrder;
