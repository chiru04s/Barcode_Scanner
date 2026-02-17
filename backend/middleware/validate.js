const Joi = require('joi');
const AppError = require('../utils/AppError');

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const msg = error.details.map((d) => d.message).join('. ');
    return next(new AppError(msg, 400));
  }
  next();
};

// ─── Schemas ─────────────────────────────────────────────
const schemas = {
  register: Joi.object({
    name: Joi.string().min(2).max(60).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    confirmPassword: Joi.string().valid(Joi.ref('password')).required()
      .messages({ 'any.only': 'Passwords do not match' }),
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  contact: Joi.object({
    name: Joi.string().min(2).max(80).required(),
    email: Joi.string().email().required(),
    message: Joi.string().min(10).max(2000).required(),
  }),

  scan: Joi.object({
    barcode: Joi.string().required(),
    name: Joi.string().required(),
    brand: Joi.string().allow('', null),
    category: Joi.string().valid('food', 'supplement', 'cosmetic', 'company', 'unknown'),
    nutritionGrade: Joi.string().allow('', null),
    ingredientsSummary: Joi.string().allow('', null),
    harmfulCount: Joi.number().integer().min(0),
    beneficialCount: Joi.number().integer().min(0),
  }),

  aiAsk: Joi.object({
    question: Joi.string().min(3).max(1000).required(),
    context: Joi.string().max(2000).allow('', null),
  }),
};

module.exports = { validate, schemas };
