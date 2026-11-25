import { Request, Response } from 'express';
import product from '../models/product';

const getProduct = (res: Response) => {
  product.find({})
    .then((products) => {
      const data = {
        items: [...products],
        total: products.length,
      };
      return res.status(200).send(data);
    })
    .catch(() => { res.status(404).send({ message: 'Продукты не найдены' }); });
};

const createNewProduct = (req: Request, res: Response) => {
  product.create({
    title: req.body.title,
    image: req.body.image,
    category: req.body.category,
    description: req.body.description ?? '',
    price: Number(req.body.price) ?? null,
  })
    .then((newProduct) => { res.status(200).send(newProduct); })
    .catch((err) => {
      if (err.code === 11000) {
        res.status(409).send({ message: err.errorResponse.errmsg });
        return;
      }
      res.status(400).send({ err });
    });
};

export { getProduct, createNewProduct };
