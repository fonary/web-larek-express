import 'dotenv/config';

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());

mongoose.connect(process.env.DB_ADDRESS ?? '');

app.listen(3000);
