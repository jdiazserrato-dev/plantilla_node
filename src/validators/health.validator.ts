import Joi from 'joi';

export const healthCheckSchema = Joi.object({
  status: Joi.string().valid('ok', 'error', 'degraded').required(),
  service: Joi.string().min(1).max(100).required(),
});

export const querySchema = Joi.object({
  service: Joi.string().optional(),
  detailed: Joi.boolean().optional(),
});
