export const envConfiguration = () => ({
  port: parseInt(process.env.PORT || '3001', 10),
  productMicroservice: {
    host: process.env.PRODUCT_MICROSERVICE_HOST || '',
    port: parseInt(process.env.PRODUCT_MICROSERVICE_PORT || '3002', 10),
  },
  orderMicroservice: {
    host: process.env.ORDER_MICROSERVICE_HOST || '',
    port: parseInt(process.env.ORDER_MICROSERVICE_PORT || '3003', 10),
  },
});
