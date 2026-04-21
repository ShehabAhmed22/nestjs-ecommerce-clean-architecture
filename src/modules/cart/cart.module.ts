import { Module } from '@nestjs/common';
import { PrismaModule } from 'src/shared/infrastructure/database/prisma/prisma.module';

import { CartController } from './presentation/controller/cart.controller';

import { CART_REPOSITORY } from './domain/cart.tokens';
import { PrismaCartRepository } from './infrastructure/presistence/prisma-cart.repo';

import { CreateCartUseCase } from './application/use-cases/create-cart.use-case';
import { GetCartUseCase } from './application/use-cases/get-cart.use-case';
import { AddCartItemUseCase } from './application/use-cases/add-item.use-case';
import { RemoveCartItemUseCase } from './application/use-cases/remove-item.use-case';
import { ClearCartUseCase } from './application/use-cases/clear-cart.use-case';

@Module({
  imports: [PrismaModule],
  controllers: [CartController],
  providers: [
    CreateCartUseCase,
    GetCartUseCase,
    AddCartItemUseCase,
    RemoveCartItemUseCase,
    ClearCartUseCase,
    {
      provide: CART_REPOSITORY,
      useClass: PrismaCartRepository,
    },
  ],
})
export class CartModule {}
