import { Inject } from '@nestjs/common';
import { USER_REPOSITORY } from '../../domain/user.tokens';
import type { UserRepository } from '../../domain/repositories/user.repo';

export class UpdateUserProfileUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly repo: UserRepository,
  ) {}

  execute(id: string, dto: any) {
    return this.repo.update(id, dto);
  }
}
