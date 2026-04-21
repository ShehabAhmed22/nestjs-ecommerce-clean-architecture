import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';

import { ApiTags, ApiOperation } from '@nestjs/swagger';

import { CreateUserUseCase } from '../../application/use-cases/create-user';
import { GetUserUseCase } from '../../application/use-cases/get-user';
import { GetAllUsersUseCase } from '../../application/use-cases/get-all-users';
import { UpdateUserUseCase } from '../../application/use-cases/update-user';
import { UpdateUserProfileUseCase } from '../../application/use-cases/update-user-profile';
import { DeleteUserUseCase } from '../../application/use-cases/delete-user';

@ApiTags('Users')
@Controller('users')
export class UserController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly getUser: GetUserUseCase,
    private readonly getAllUsers: GetAllUsersUseCase,
    private readonly updateUser: UpdateUserUseCase,
    private readonly updateProfile: UpdateUserProfileUseCase,
    private readonly deleteUser: DeleteUserUseCase,
  ) {}

  // 🟢 CREATE USER
  @Post()
  @ApiOperation({ summary: 'Create new user' })
  create(@Body() dto: any) {
    return this.createUser.execute(dto);
  }

  // 🟢 GET ALL USERS
  @Get()
  @ApiOperation({ summary: 'Get all users' })
  findAll() {
    return this.getAllUsers.execute();
  }

  // 🟢 GET USER BY ID
  @Get(':id')
  @ApiOperation({ summary: 'Get user by id' })
  findOne(@Param('id') id: string) {
    return this.getUser.execute(id);
  }

  // 🟢 UPDATE USER
  @Patch(':id')
  @ApiOperation({ summary: 'Update user' })
  update(@Param('id') id: string, @Body() dto: any) {
    return this.updateUser.execute(id, dto);
  }

  // 🟢 DELETE USER
  @Delete(':id')
  @ApiOperation({ summary: 'Delete user' })
  delete(@Param('id') id: string) {
    return this.deleteUser.execute(id);
  }
}
