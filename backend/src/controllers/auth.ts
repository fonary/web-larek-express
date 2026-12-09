import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ms from 'ms';
import config from '../config';
import { BadRequestError, ConflictError } from '../errors';
import user, { User } from '../models/user';

interface AuthSuccessResponse {
  success: boolean;
  user: Pick<User, 'name' | 'email'> & { 'id': string };
  accessToken: string;
}

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newUser = await user.create({
      name: req.body.name,
      email: req.body.email,
      password: req.body.password,
    });

    const accessToken = jwt.sign(
      { _id: newUser._id },
      config.authAccessTokenSecret,
      { expiresIn: ms(config.authAccessTokenExpiry as ms.StringValue) },
    );
    const refreshToken = jwt.sign(
      { _id: newUser._id },
      config.authRefreshTokenSecret,
      { expiresIn: ms(config.authRefreshTokenExpiry as ms.StringValue) },
    );

    newUser.tokens.push({ token: refreshToken });
    newUser.save();

    const response: AuthSuccessResponse = {
      success: true,
      user: {
        name: newUser.name,
        email: newUser.email,
        id: newUser.id,
      },
      accessToken,
    };

    res.status(201).send(response);
  } catch (err) {
    if (err instanceof Error && err.message.includes('E11000')) {
      return next(new ConflictError(err.message));
    }
    return next(
      new BadRequestError(
        'Ошибка валидации данных при регистрации пользователя',
      ),
    );
  }
  return undefined;
};

export { register };
