import { Injectable } from '@nestjs/common';
import { JwtTokenService } from '../../infrastructure/jwt/jwt.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class RegisterUseCase {
  constructor(private readonly jwtService: JwtTokenService) {}

  async execute(dto: any) {
    const hashed = await bcrypt.hash(dto.password, 10);

    const user = {
      id: crypto.randomUUID(),
      email: dto.email,
      password: hashed,
      role: 'USER',
    };

    return this.jwtService.generateTokens(user);
  }
}
