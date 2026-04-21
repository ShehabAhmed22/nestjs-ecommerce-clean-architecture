import { Module } from '@nestjs/common';

import { CategoryController } from './presentation/controller/category.controller';

import { PrismaCategoryRepository } from './infrastructure/presistence/prisma-category.repo';

import { CreateCategoryUseCase } from './application/use-cases/create-category';
import { GetAllCategoriesUseCase } from './application/use-cases/get-all-categories';
import { GetCategoryUseCase } from './application/use-cases/get-category';
import { UpdateCategoryUseCase } from './application/use-cases/update-category';
import { DeleteCategoryUseCase } from './application/use-cases/delete-category';

import { CATEGORY_REPOSITORY } from './domain/category.tokens';
import { PrismaModule } from 'src/shared/infrastructure/database/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [CategoryController],
  providers: [
    // use cases
    CreateCategoryUseCase,
    GetAllCategoriesUseCase,
    GetCategoryUseCase,
    UpdateCategoryUseCase,
    DeleteCategoryUseCase,

    // repository
    {
      provide: CATEGORY_REPOSITORY,
      useClass: PrismaCategoryRepository,
    },
  ],
})
export class CategoryModule {}
