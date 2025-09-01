import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';
import { RpcCustomExceptionFilter } from '@common/exceptions/rpc-custom-exception.filter';
import { envConfiguration } from '@config/app.config';

const envs = envConfiguration();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('NestApplication');

  app.setGlobalPrefix('api');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  app.useGlobalFilters(new RpcCustomExceptionFilter());

  await app.listen(envs.port, () => {
    logger.log(`Gateway running on port ${envs.port}`);
  });
}
bootstrap();
