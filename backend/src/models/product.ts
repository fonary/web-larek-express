import { Schema, model } from 'mongoose';

type Image = {
  fileName: string;
  originalName: string;
};

interface Product {
  title: string;
  image: Image;
  category: string;
  description?: string | null;
  price?: number | null;
}

// interface ProductModel extends Model<Product> {
//   getPriceProductsByIds: (ids: string[]) => Promise<Document<unknown, any, Product>>
// }

const imageSchema = new Schema<Image>({
  fileName: {
    type: String,
    required: true,
  },
  originalName: {
    type: String,
    required: true,
  },
});

const productSchema = new Schema<Product>({
  title: {
    type: String,
    minlength: 2,
    maxlength: 30,
    required: true,
    unique: true,
  },
  image: imageSchema,
  category: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: Number,
    default: null,
  },
});

// productSchema.static('getPriceProductsByIds', function getPriceProductsByIds(ids: string[]) {
//   return this.find({ id: { $in: ids } }).select('price');
// });

export default model<Product>('product', productSchema);
