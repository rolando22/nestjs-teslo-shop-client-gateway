import { IsEnum, IsOptional } from 'class-validator';

import { PaginationDto } from '@common/dtos/pagination.dto';
import { OrderStatus } from '../enums/order-status.enum';

export class FilterOrderDto extends PaginationDto {
  @IsEnum(Object.values(OrderStatus), {
    message: `Possible status values are ${Object.values(OrderStatus).toString()}`,
  })
  @IsOptional()
  status?: OrderStatus;
}
