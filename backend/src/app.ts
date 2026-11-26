import 'dotenv/config';

import path from 'path';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import productRoutes from './routes/products';

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.DB_ADDRESS ?? '');

app.use('/', productRoutes);
app.use(express.static(path.join(__dirname, 'public')));

app.listen(3000);
