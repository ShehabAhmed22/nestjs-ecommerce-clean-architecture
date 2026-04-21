import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/shared/infrastructure/database/prisma/prisma.module';

import { OrderController } from './presentation/controller/order.controller';

import { ORDER_REPOSITORY } from './domain/order.tokens';
import { PrismaOrderRepository } from './infrastructure/persistence/prisma-order.repo';

import { CreateOrderUseCase } from './application/use-cases/create-order.use-case';
import { GetOrdersUseCase } from './application/use-cases/get-orders.use-case';

@Module({
  imports: [PrismaModule],
  controllers: [OrderController],
  providers: [
    // Use cases
    CreateOrderUseCase,
    GetOrdersUseCase,

    // DI Repository
    {
      provide: ORDER_REPOSITORY,
      useClass: PrismaOrderRepository,
    },
  ],
})
export class OrderModule {}
