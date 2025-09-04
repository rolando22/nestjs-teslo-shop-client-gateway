import { IsEnum } from 'class-validator';
import { OrderStatus } from '../enums/order-status.enum';

export class UpdateOrderStatusDto {
  @IsEnum(Object.values(OrderStatus), {
    message: `Possible status values are ${Object.values(OrderStatus).toString()}`,
  })
  status: OrderStatus;
}
