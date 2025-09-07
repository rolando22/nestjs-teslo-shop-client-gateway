export const envConfiguration = () => ({
  port: parseInt(process.env.PORT || '3001', 10),
  natsServers: (process.env.NATS_SERVERS || '').split(','),
});
