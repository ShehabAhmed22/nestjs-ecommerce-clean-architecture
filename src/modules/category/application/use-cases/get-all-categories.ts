import { Inject } from '@nestjs/common';
import { CATEGORY_REPOSITORY } from '../../domain/category.tokens';
import type { CategoryRepository } from '../../domain/repositories/category.repo';

export class GetAllCategoriesUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly repo: CategoryRepository,
  ) {}

  execute() {
    return this.repo.findAll();
  }
}
