import { Inject, Injectable } from '@nestjs/common';
import { PRODUCT_REPOSITORY } from '../../domain/product.tokens';
import { ProductRepository } from '../../domain/repositories/product.repo';

@Injectable()
export class UpdateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly repo: ProductRepository,
  ) {}

  execute(id: string, dto: any) {
    return this.repo.update(id, dto);
  }
}
