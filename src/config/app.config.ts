export const envConfiguration = () => ({
  port: parseInt(process.env.PORT || '3001', 10),
});
