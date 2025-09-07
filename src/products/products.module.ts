import { Module } from '@nestjs/common';

import { NatsModule } from '@transports/nats/nats.module';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

@Module({
  imports: [NatsModule],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
