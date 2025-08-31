import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('NestApplication');

  await app.listen(process.env.PORT ?? 3001, () => {
    logger.log(`Gateway running on port ${process.env.PORT ?? 3001}`);
  });
}
bootstrap();
