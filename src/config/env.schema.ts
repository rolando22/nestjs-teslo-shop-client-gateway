import * as Joi from 'joi';

export const envSchema = Joi.object({
  // APP
  // GENERAL
  PORT: Joi.number().required(),
  // MICROSERVICES
  // PRODUCT MICROSERVICE
  PRODUCT_MICROSERVICE_HOST: Joi.string().required(),
  PRODUCT_MICROSERVICE_PORT: Joi.number().required(),
  // ORDER MICROSERVICE
  ORDER_MICROSERVICE_HOST: Joi.string().required(),
  ORDER_MICROSERVICE_PORT: Joi.number().required(),
});
