import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PRODUCT_MICROSERVICE } from '@const/index';

@Module({
  imports: [
    ConfigModule,
    ClientsModule.registerAsync([
      {
        name: PRODUCT_MICROSERVICE,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: configService.get<string>('productMicroservice.host'),
            port: configService.get<number>('productMicroservice.port'),
          },
        }),
      },
    ]),
  ],
  controllers: [ProductsController],
  providers: [ProductsService],
})
export class ProductsModule {}
