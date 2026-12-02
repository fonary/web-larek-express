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
      next(new BadRequestError(`Товар с id ${iterToString(productNotFound)} не найден`));
      return;
    }

    if (productNotBuy.length > 0) {
      next(new BadRequestError(`Товар с id ${iterToString(productNotBuy)} не продается`));
      return;
    }

    if (total !== totalCost) {
      next(new BadRequestError('Неверная сумма заказа'));
      return;
    }

    const orderId = simpleFaker.string.uuid();
    res.status(200).send({ id: orderId, total: totalCost });
  } catch (err) {
    next(new InternalServerError('Произошла внутренняя ошибка сервера'));
  }
};

export default createOrder;
