import { User, Role } from '../../domain/entities/user.entity';

export class UserMapper {
  toDomain(raw: any): User {
    return new User(
      raw.id,
      raw.email,
      raw.password,
      raw.firstName,
      raw.lastName,
      raw.role as Role,
      raw.refreshToken,
      raw.createdAt,
      raw.updatedAt,
    );
  }

  toPersistence(user: User) {
    return {
      id: user.id,
      email: user.email,
      password: user.password,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      refreshToken: user.refreshToken,
    };
  }
}
