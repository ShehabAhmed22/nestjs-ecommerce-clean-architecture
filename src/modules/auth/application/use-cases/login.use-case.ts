import { Inject, Injectable } from '@nestjs/common';
import { USER_REPOSITORY } from '../../../users/domain/user.tokens';
import type { UserRepository } from '../../../users/domain/repositories/user.repo';
import { JwtTokenService } from '../../infrastructure/jwt/jwt.service';

@Injectable()
export class LoginUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepo: UserRepository,
    private readonly jwt: JwtTokenService,
  ) {}

  async execute(dto: any) {
    const user = await this.userRepo.findByEmail(dto.email);

    if (!user) throw new Error('User not found');

    return this.jwt.generateTokens(user);
  }
}
