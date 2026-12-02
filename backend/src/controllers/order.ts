import { Request, Response, NextFunction } from 'express';
import { simpleFaker } from '@faker-js/faker';
import product from '../models/product';
import { InternalServerError } from '../errors';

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

    const productsIdToString = (iterable: Iterable<string>): string => [...iterable].join(', ');

    if (productNotFound.size > 0) {
      res
        .status(400)
        .send({
          message: `Товар с id ${productsIdToString(productNotFound)} не найден`,
        });
      return;
    }

    if (productNotBuy.length > 0) {
      res
        .status(400)
        .send({
          message: `Товар с id ${productsIdToString(productNotBuy)} не продается`,
        });
      return;
    }

    if (total !== totalCost) {
      res.status(400).send({ message: 'Неверная сумма заказа' });
      return;
    }

    const orderId = simpleFaker.string.uuid();
    res.status(200).send({ id: orderId, total: totalCost });
  } catch (err) {
    next(new InternalServerError('Произошла внутренняя ошибка сервера'));
    // res.status(500).send(err);
  }
};

export default createOrder;
