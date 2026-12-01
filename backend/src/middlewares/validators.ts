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
  items: Joi.array().items(Joi.string().required()),
});

export default celebrate({ [Segments.BODY]: orderSchema });
