import { Injectable } from '@nestjs/common';
import { JwtTokenService } from '../../infrastructure/jwt/jwt.service';

@Injectable()
export class RefreshTokenUseCase {
  constructor(private readonly jwtService: JwtTokenService) {}

  execute(user: any) {
    return this.jwtService.generateTokens(user);
  }
}
