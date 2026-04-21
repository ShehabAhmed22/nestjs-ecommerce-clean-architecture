import { Inject } from '@nestjs/common';
import { USER_REPOSITORY } from '../../domain/user.tokens';
import type { UserRepository } from '../../domain/repositories/user.repo';
import { User, Role } from '../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly repo: UserRepository,
  ) {}

  async execute(dto: any) {
    const hashed = await bcrypt.hash(dto.password, 10);

    const user = new User(
      crypto.randomUUID(),
      dto.email,
      hashed,
      dto.firstName ?? null,
      dto.lastName ?? null,
      Role.USER,
      null,
      new Date(),
      new Date(),
    );

    return this.repo.create(user);
  }
}
