import { Module } from '@nestjs/common';

import { PrismaModule } from 'src/shared/infrastructure/database/prisma/prisma.module';

import { ProductController } from './presentation/controller/product.controoler';

import { PrismaProductRepository } from './infrastructure/presistence/prisma-product.repo';

import { PRODUCT_REPOSITORY } from './domain/product.tokens';

import { CreateProductUseCase } from './application/use-case/create-product';
import { GetAllProductsUseCase } from './application/use-case/get-all-product';
import { GetProductUseCase } from './application/use-case/get-one-product';
import { UpdateProductUseCase } from './application/use-case/update-product';
import { DeleteProductUseCase } from './application/use-case/delete-product';

@Module({
  imports: [PrismaModule],
  controllers: [ProductController],
  providers: [
    CreateProductUseCase,
    GetAllProductsUseCase,
    GetProductUseCase,
    UpdateProductUseCase,
    DeleteProductUseCase,

    {
      provide: PRODUCT_REPOSITORY,
      useClass: PrismaProductRepository,
    },
  ],
})
export class ProductModule {}
