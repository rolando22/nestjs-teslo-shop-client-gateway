import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateProductDto, FilterProductDto, UpdateProductDto } from './dtos';
import { ProductMSCmd } from './enums/product-microservice-cmd.enum';
import { PRODUCT_MICROSERVICE } from '@const/index';

import type { Product } from './interfaces/product.interface';

@Injectable()
export class ProductsService {
  constructor(
    @Inject(PRODUCT_MICROSERVICE) private readonly productsClient: ClientProxy,
  ) {}

  findAll(filter: FilterProductDto) {
    return this.productsClient.send({ cmd: ProductMSCmd.GET_ALL }, filter);
  }

  async findOne(id: Product['id']) {
    try {
      const resp = await firstValueFrom<{ data: Product }>(
        this.productsClient.send({ cmd: ProductMSCmd.GET_ONE }, { id }),
      );

      return resp;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async create(createProductDto: CreateProductDto) {
    try {
      const resp = await firstValueFrom<{ data: Product; message: string }>(
        this.productsClient.send(
          { cmd: ProductMSCmd.CREATE },
          createProductDto,
        ),
      );

      return resp;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async update(id: Product['id'], updateProductDto: UpdateProductDto) {
    try {
      const resp = await firstValueFrom<{ data: Product; message: string }>(
        this.productsClient.send(
          { cmd: ProductMSCmd.UPDATE },
          { id, ...updateProductDto },
        ),
      );

      return resp;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async delete(id: Product['id']) {
    try {
      const resp = await firstValueFrom<{ data: Product; message: string }>(
        this.productsClient.send({ cmd: ProductMSCmd.DELETE }, { id }),
      );

      return resp;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }
}
