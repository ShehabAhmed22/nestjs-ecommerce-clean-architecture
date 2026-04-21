import { Injectable, Inject } from '@nestjs/common';
import { CATEGORY_REPOSITORY } from '../../domain/category.tokens';
import type { CategoryRepository } from '../../domain/repositories/category.repo';

@Injectable()
export class CreateCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly repo: CategoryRepository,
  ) {}

  execute(dto: any) {
    return this.repo.create(dto);
  }
}
