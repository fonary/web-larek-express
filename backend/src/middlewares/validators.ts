import { celebrate, Joi, Segments } from 'celebrate';

const orderSchema = Joi.object({
  payment: Joi.string().valid('card', 'online').required(),
  email: Joi.string().email().required(),
  phone: Joi.string()
    .pattern(/^\+\d{7,15}$/)
    .min(8)
    .max(16)
    .required(),
  address: Joi.string().required(),
  total: Joi.number().required(),
  items: Joi.array().items(Joi.string().required()).required(),
});

const productSchema = Joi.object({
  title: Joi.string().min(2).max(30).required(),
  image: Joi.object({
    fileName: Joi.string().required(),
    originalName: Joi.string().required(),
  }).required(),
  category: Joi.string().required(),
  description: Joi.string().optional(),
  price: Joi.number().optional(),
});

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(30).optional(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const productIdSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

export const createOrderValidator = celebrate({ [Segments.BODY]: orderSchema });
export const createProductValidator = celebrate({ [Segments.BODY]: productSchema });
export const productIdValidator = celebrate({ [Segments.PARAMS]: productIdSchema });
export const registerValidator = celebrate({ [Segments.BODY]: registerSchema });
export const loginValidator = celebrate({ [Segments.BODY]: loginSchema });
