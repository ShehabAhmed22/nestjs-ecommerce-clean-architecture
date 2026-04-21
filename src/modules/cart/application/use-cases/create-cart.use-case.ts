import { Injectable, Inject } from '@nestjs/common';
import { CART_REPOSITORY } from '../../domain/cart.tokens';
import { CartRepository } from '../../domain/repositories/cart.repo';

@Injectable()
export class CreateCartUseCase {
  constructor(
    @Inject(CART_REPOSITORY)
    private repo: CartRepository,
  ) {}

  execute(userId: string) {
    return this.repo.createCart(userId);
  }
}
