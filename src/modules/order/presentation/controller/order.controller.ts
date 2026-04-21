import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';

import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { JwtAuthGuard } from 'src/modules/auth/infrastructure/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/infrastructure/guards/roles.guard';
import { Roles } from 'src/modules/auth/infrastructure/guards/roles.decorator';

import { CreateOrderUseCase } from '../../application/use-cases/create-order.use-case';
import { GetOrdersUseCase } from '../../application/use-cases/get-orders.use-case';

@ApiTags('Orders')
@Controller('orders')
export class OrderController {
  constructor(
    private readonly createOrder: CreateOrderUseCase,
    private readonly getOrders: GetOrdersUseCase,
  ) {}

  // 🟢 CREATE ORDER (USER)
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create order (USER)' })
  create(@Req() req: any, @Body() dto: any) {
    return this.createOrder.execute({
      userId: req.user.userId,
      ...dto,
    });
  }

  // 🔐 GET ALL ORDERS (ADMIN ONLY)
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all orders (ADMIN only)' })
  findAll() {
    return this.getOrders.execute();
  }
}
