import { Injectable, Inject } from '@nestjs/common';
import { ORDER_REPOSITORY } from '../../domain/order.tokens';
import { OrderRepository } from '../../domain/repositories/order.repo';

@Injectable()
export class GetOrdersUseCase {
  constructor(
    @Inject(ORDER_REPOSITORY)
    private readonly repo: OrderRepository,
  ) {}

  execute() {
    return this.repo.findAll();
  }
}
