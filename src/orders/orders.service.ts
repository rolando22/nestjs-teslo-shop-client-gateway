import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateOrderDto, FilterOrderDto, UpdateOrderStatusDto } from './dto';
import { OrderMSCmd } from './enums/order-microservice-cmd.enum';
import { NATS_SERVICE } from '@const/index';

import type { Order } from './interfaces/order.interfaces';

@Injectable()
export class OrdersService {
  constructor(@Inject(NATS_SERVICE) private readonly client: ClientProxy) {}

  async findAll(filter: FilterOrderDto) {
    try {
      const respose = await firstValueFrom<{ data: Order[] }>(
        this.client.send({ cmd: OrderMSCmd.FIND_ALL }, filter),
      );

      return respose;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async findOne(id: string) {
    try {
      const response = await firstValueFrom<{ data: Order }>(
        this.client.send({ cmd: OrderMSCmd.FIND_ONE }, { id }),
      );

      return response;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async create(createOrderDto: CreateOrderDto) {
    try {
      const newOrder = await firstValueFrom<{ message: string; data: Order }>(
        this.client.send({ cmd: OrderMSCmd.CREATE }, createOrderDto),
      );
      return newOrder;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async changeStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto) {
    try {
      const response = await firstValueFrom<{ message: string; data: Order }>(
        this.client.send(
          { cmd: OrderMSCmd.CHANGE_STATUS },
          { id, ...updateOrderStatusDto },
        ),
      );

      return response;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }
}
