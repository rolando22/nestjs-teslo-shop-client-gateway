import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { OrdersModule } from '@orders/orders.module';
import { ProductsModule } from '@products/products.module';
import { NatsModule } from '@transports/nats/nats.module';
import { envConfiguration } from '@config/app.config';
import { envSchema } from '@config/env.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [envConfiguration],
      validationSchema: envSchema,
      isGlobal: true,
    }),
    ProductsModule,
    OrdersModule,
    NatsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
