import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

import { RegisterUseCase } from '../../application/use-cases/register.use-case';
import { LoginUseCase } from '../../application/use-cases/login.use-case';
import { RefreshTokenUseCase } from '../../application/use-cases/refresh-token.use-case';

import { RegisterDto } from '../dtos/register.dto';
import { LoginDto } from '../dtos/login.dto';
import { RefreshDto } from '../dtos/refresh.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly register: RegisterUseCase,
    private readonly login: LoginUseCase,
    private readonly refresh: RefreshTokenUseCase,
  ) {}

  // 🟢 REGISTER
  @Post('register')
  @ApiOperation({ summary: 'Register new user' })
  registerUser(@Body() dto: RegisterDto) {
    return this.register.execute(dto);
  }

  // 🟢 LOGIN
  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  loginUser(@Body() dto: LoginDto) {
    return this.login.execute(dto);
  }

  // 🟢 REFRESH TOKEN
  @Post('refresh')
  @ApiOperation({ summary: 'Refresh access token' })
  refreshToken(@Body() dto: RefreshDto) {
    return this.refresh.execute(dto);
  }
}
