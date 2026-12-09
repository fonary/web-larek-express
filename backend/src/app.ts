import 'dotenv/config';

import path from 'path';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { errors } from 'celebrate';

import config from './config';
import { requestLogger, errorLogger } from './middlewares/logger';
import errorHandler from './middlewares/error-handler';
import router from './routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

app.use(requestLogger);

mongoose.connect(config.dbAddress);

app.use('/', router);
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use(errorLogger);
app.use(errors());
app.use(errorHandler);

app.use('*', (_req, res) => {
  res.status(404).json({ message: 'Ресурс не найден' });
});

app.listen(config.port);
