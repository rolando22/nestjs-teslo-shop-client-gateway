import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  ParseUUIDPipe,
  Query,
} from '@nestjs/common';

import { OrdersService } from './orders.service';
import { CreateOrderDto, FilterOrderDto, UpdateOrderStatusDto } from './dto';
import { PaginationDto } from '@common/dtos/pagination.dto';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  findAll(@Query() query: FilterOrderDto) {
    return this.ordersService.findAll(query);
  }

  @Get('/status/:status')
  findAllByStatus(
    @Param('status') status: FilterOrderDto['status'],
    @Query() query: PaginationDto,
  ) {
    return this.ordersService.findAll({ ...query, status });
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.ordersService.findOne(id);
  }

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.ordersService.create(createOrderDto);
  }

  @Patch(':id')
  changeStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.changeStatus(id, updateOrderStatusDto);
  }
}
