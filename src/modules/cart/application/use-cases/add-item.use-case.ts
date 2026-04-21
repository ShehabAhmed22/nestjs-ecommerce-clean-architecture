import { Injectable, Inject } from '@nestjs/common';
import { CART_REPOSITORY } from '../../domain/cart.tokens';
import { CartRepository } from '../../domain/repositories/cart.repo';

@Injectable()
export class AddCartItemUseCase {
  constructor(
    @Inject(CART_REPOSITORY)
    private repo: CartRepository,
  ) {}

  execute(userId: string, productId: string, quantity: number) {
    return this.repo.addItem(userId, productId, quantity);
  }
}
