export const envConfiguration = () => ({
  port: parseInt(process.env.PORT || '3001', 10),
  productMicroservice: {
    host: process.env.PRODUCT_MICROSERVICE_HOST || '',
    port: parseInt(process.env.PRODUCT_MICROSERVICE_PORT || '3002', 10),
  },
});
