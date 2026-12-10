import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import ms from 'ms';
import bcrypt from 'bcryptjs';
import { Types } from 'mongoose';
import config from '../config';
import { BadRequestError, ConflictError, UnauthorizedError } from '../errors';
import user, { User } from '../models/user';

interface AuthSuccessResponse {
  success: boolean;
  user: Pick<User, 'name' | 'email'> & { 'id': string };
  accessToken: string;
}

const getTokens = (_id: Types.ObjectId) => {
  const idStr = _id.toString();
  const accessToken = jwt.sign(
    { _id: idStr },
    config.authAccessTokenSecret,
    { expiresIn: ms(config.authAccessTokenExpiry as ms.StringValue) },
  );
  const refreshToken = jwt.sign(
    { _id: idStr },
    config.authRefreshTokenSecret,
    { expiresIn: ms(config.authRefreshTokenExpiry as ms.StringValue) },
  );
  return { accessToken, refreshToken };
};

const sendAuthResponse = (
  res: Response,
  status: number,
  userInfo: Pick<User, 'name' | 'email'> & { id: string },
  accessToken: string,
  refreshToken: string,
) => {
  const response: AuthSuccessResponse = {
    success: true,
    user: userInfo,
    accessToken,
  };

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
    maxAge: ms(config.authRefreshTokenExpiry as ms.StringValue),
    path: '/',
  });

  res.status(status).send(response);
};

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, email, password } = req.body;
    const newUser = await user.create({ name, email, password });

    const { accessToken, refreshToken } = getTokens(newUser._id);

    newUser.tokens.push({ token: refreshToken });
    await newUser.save();

    sendAuthResponse(res, 201, {
      name: newUser.name,
      email: newUser.email,
      id: newUser.id,
    }, accessToken, refreshToken);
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

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const userFound = await user.findOne({ email }).select('+password +tokens');

    const isPasswordCorrect = await bcrypt.compare(password, userFound?.password ?? '');

    if (!userFound || !isPasswordCorrect) {
      return next(new UnauthorizedError('Неверный email или пароль'));
    }

    const { accessToken, refreshToken } = getTokens(userFound._id);

    userFound.tokens.push({ token: refreshToken });
    await userFound.save();

    sendAuthResponse(res, 200, {
      name: userFound.name,
      email: userFound.email,
      id: userFound.id,
    }, accessToken, refreshToken);
  } catch (error) {
    return next(new BadRequestError('Ошибка при авторизации'));
  }
  return undefined;
};

const refreshAccessToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
      return next(new UnauthorizedError('Не валидный токен'));
    }

    const decoded = jwt.verify(
      refreshToken,
      config.authRefreshTokenSecret,
    ) as { _id: string };

    const userFound = await user.findById(decoded._id).select('+tokens');

    if (!userFound) {
      return next(new UnauthorizedError('Не валидный токен'));
    }

    const tokenExists = userFound.tokens.some(
      (item) => item.token === refreshToken,
    );

    if (!tokenExists) {
      return next(new UnauthorizedError('Не валидный токен'));
    }

    userFound.tokens = userFound.tokens.filter(
      (item) => item.token !== refreshToken,
    );

    const { accessToken, refreshToken: newRefreshToken } = getTokens(userFound._id);

    userFound.tokens.push({ token: newRefreshToken });
    await userFound.save();

    sendAuthResponse(res, 200, {
      name: userFound.name,
      email: userFound.email,
      id: userFound.id,
    }, accessToken, newRefreshToken);
  } catch (error) {
    return next(new UnauthorizedError('Не валидный токен'));
  }
  return undefined;
};

export { register, login, refreshAccessToken };
