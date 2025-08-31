import * as Joi from 'joi';

export const envSchema = Joi.object({
  PORT: Joi.number().required(),
  PRODUCT_MICROSERVICE_HOST: Joi.string().required(),
  PRODUCT_MICROSERVICE_PORT: Joi.number().required(),
});
