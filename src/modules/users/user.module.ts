import { Module } from '@nestjs/common';

import { UserController } from './presentation/controllers/user.controller';

import { PrismaUserRepository } from './infrastructure/persistence/prisma-user.repo';
import { UserMapper } from './infrastructure/mappers/user.mapper';

import { USER_REPOSITORY } from './domain/user.tokens';

import { GetAllUsersUseCase } from './application/use-cases/get-all-users';
import { GetUserUseCase } from './application/use-cases/get-user';
import { CreateUserUseCase } from './application/use-cases/create-user';
import { UpdateUserUseCase } from './application/use-cases/update-user';
import { DeleteUserUseCase } from './application/use-cases/delete-user';
import { UpdateUserProfileUseCase } from './application/use-cases/update-user-profile';

import { PrismaModule } from 'src/shared/infrastructure/database/prisma/prisma.module';

@Module({
  imports: [
    PrismaModule, // 👈 مهم جدًا جدًا
  ],
  controllers: [UserController],
  providers: [
    // use cases
    GetAllUsersUseCase,
    GetUserUseCase,
    CreateUserUseCase,
    UpdateUserUseCase,
    DeleteUserUseCase,
    UpdateUserProfileUseCase,

    // mapper
    UserMapper,

    // repository binding
    {
      provide: USER_REPOSITORY,
      useClass: PrismaUserRepository,
    },
  ],
  exports: [USER_REPOSITORY], // 👈 مهم لو هتستخدمه في AuthModule
})
export class UserModule {}
