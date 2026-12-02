import 'dotenv/config';

import path from 'path';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import { errors } from 'celebrate';
import errorHandler from './middlewares/error-handler';
import productRoutes from './routes/products';
import orderRoutes from './routes/order';

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.DB_ADDRESS ?? '');

app.use('/product', productRoutes);
app.use('/order', orderRoutes);
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use(errors());
app.use(errorHandler);

app.listen(3000);
