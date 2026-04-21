import { Inject, Injectable } from '@nestjs/common';
import { PRODUCT_REPOSITORY } from '../../domain/product.tokens';
import { ProductRepository } from '../../domain/repositories/product.repo';

@Injectable()
export class DeleteProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly repo: ProductRepository,
  ) {}

  execute(id: string) {
    return this.repo.delete(id);
  }
}
