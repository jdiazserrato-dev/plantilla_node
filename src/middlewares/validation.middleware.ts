import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';

export const validate = (schema: Joi.ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const { error } = schema.validate(req.body || req.query, { abortEarly: false });

    if (error) {
      const message = error.details.map((detail) => detail.message).join(', ');
      res.status(400).json({
        status: 'error',
        statusCode: 400,
        message,
      });
      return;
    }

    next();
  };
};
