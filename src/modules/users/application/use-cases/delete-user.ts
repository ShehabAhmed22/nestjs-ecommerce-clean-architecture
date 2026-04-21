import { Inject } from '@nestjs/common';
import { USER_REPOSITORY } from '../../domain/user.tokens';
import type { UserRepository } from '../../domain/repositories/user.repo';

export class DeleteUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly repo: UserRepository,
  ) {}

  execute(id: string) {
    return this.repo.delete(id);
  }
}
