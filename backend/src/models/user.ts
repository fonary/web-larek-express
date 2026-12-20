import { Schema, model } from 'mongoose';
import bcrypt from 'bcryptjs';
import { config } from '../config';

type Token = {
    token: string
}

export interface User {
    name: string;
    email: string;
    password: string;
    tokens: Token[];
}

const tokenSchema = new Schema<Token>({
  token: {
    type: String,
  },
});

const userSchema = new Schema<User>({
  name: {
    type: String,
    minlength: [2, 'Минимальная длина поля "name" - 2'],
    maxlength: [30, 'Максимальная длина поля "name" - 30'],
    default: 'Ё-мое',
  },
  email: {
    type: String,
    required: [true, 'Поле "email" должно быть заполнено'],
    unique: true,
  },
  password: {
    type: String,
    minlength: [6, 'Минимальная длина поля "password" - 6'],
    required: [true, 'Поле "password" должно быть заполнено'],
    select: false,
  },
  tokens: {
    type: [tokenSchema],
    select: false,
  },
});

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, config.saltRounds);
});

export default model<User>('user', userSchema);
