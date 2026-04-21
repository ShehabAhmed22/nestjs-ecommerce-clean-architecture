import { Inject } from '@nestjs/common';
import { CATEGORY_REPOSITORY } from '../../domain/category.tokens';
import type { CategoryRepository } from '../../domain/repositories/category.repo';

export class DeleteCategoryUseCase {
  constructor(
    @Inject(CATEGORY_REPOSITORY)
    private readonly repo: CategoryRepository,
  ) {}

  execute(id: string) {
    return this.repo.delete(id);
  }
}
