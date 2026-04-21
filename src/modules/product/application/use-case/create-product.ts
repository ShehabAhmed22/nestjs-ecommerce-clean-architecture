import { Injectable, Inject } from '@nestjs/common';
import { PRODUCT_REPOSITORY } from '../../domain/product.tokens';
import type { ProductRepository } from '../../domain/repositories/product.repo';

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly repo: ProductRepository,
  ) {}

  execute(dto: any) {
    return this.repo.create(dto);
  }
}
