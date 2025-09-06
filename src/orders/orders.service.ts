import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy, RpcException } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';

import { CreateOrderDto, FilterOrderDto, UpdateOrderStatusDto } from './dto';
import { OrderMSCmd } from './enums/order-microservice-cmd.enum';
import { ORDER_MICROSERVICE } from '@const/index';

import type { Order } from './interfaces/order.interfaces';

@Injectable()
export class OrdersService {
  constructor(
    @Inject(ORDER_MICROSERVICE) private readonly ordersClient: ClientProxy,
  ) {}

  findAll(filter: FilterOrderDto) {
    return this.ordersClient.send({ cmd: OrderMSCmd.FIND_ALL }, filter);
  }

  async findOne(id: string) {
    try {
      const response = await firstValueFrom<{ data: Order }>(
        this.ordersClient.send({ cmd: OrderMSCmd.FIND_ONE }, { id }),
      );

      return response;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async create(createOrderDto: CreateOrderDto) {
    try {
      const newOrder = await firstValueFrom<{ message: string; data: Order }>(
        this.ordersClient.send({ cmd: OrderMSCmd.CREATE }, createOrderDto),
      );
      return newOrder;
    } catch (error) {
      throw new RpcException(error as string | object);
    }
  }

  async changeStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto) {
    try {
      const response = await firstValueFrom<{ message: string; data: Order }>(
        this.ordersClient.send(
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
