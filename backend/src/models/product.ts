import { Schema, model } from 'mongoose';
import path from 'path';
import fs from 'fs';
import { config } from '../config';
import { logger } from '../middlewares/logger';

type Image = {
  fileName: string;
  originalName: string;
};

export interface Product {
  title: string;
  image: Image;
  category: string;
  description?: string;
  price?: number | null;
}

const imageSchema = new Schema<Image>({
  fileName: {
    type: String,
    required: [true, 'Поле "fileName" должно быть заполнено'],
  },
  originalName: {
    type: String,
    required: [true, 'Поле "originalName" должно быть заполнено'],
  },
});

const productSchema = new Schema<Product>({
  title: {
    type: String,
    minlength: [2, 'Минимальная длина поля "title" - 2'],
    maxlength: [30, 'Максимальная длина поля "title" - 30'],
    required: [true, 'Поле "title" должно быть заполнено'],
    unique: true,
  },
  image: {
    type: imageSchema,
    required: [true, 'Поле "image" должно быть заполнено'],
  },
  category: {
    type: String,
    required: [true, 'Поле "category" должно быть заполнено'],
  },
  description: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    default: null,
  },
});

productSchema.post('findOneAndDelete', { document: true, query: false }, (doc: Product) => {
  const { image } = doc;

  const imagePath = path.join(config.uploadPath, image.fileName);
  fs.unlink(imagePath, (err) => {
    if (err && err.code !== 'ENOENT') {
      logger.error({
        message: 'Ошибка при удалении файла изображения',
        fileName: image.fileName,
        error: err.message,
      });
    }
  });
});

export default model<Product>('product', productSchema);
