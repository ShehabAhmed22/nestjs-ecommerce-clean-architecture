import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma/prisma.service';
import { UserMapper } from '../mappers/user.mapper';
import type { UserRepository } from '../../domain/repositories/user.repo';

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(
    private readonly prisma: PrismaService,
    private readonly mapper: UserMapper,
  ) {}

  async create(user: any) {
    const data = this.mapper.toPersistence(user);
    const created = await this.prisma.user.create({ data });
    return this.mapper.toDomain(created);
  }

  async findById(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? this.mapper.toDomain(user) : null;
  }

  async findAll() {
    const users = await this.prisma.user.findMany();
    return users.map(this.mapper.toDomain);
  }

  async update(id: string, data: any) {
    const updated = await this.prisma.user.update({
      where: { id },
      data,
    });

    return this.mapper.toDomain(updated);
  }

  async delete(id: string) {
    await this.prisma.user.delete({ where: { id } });
  }
  async findByEmail(email: string) {
    const user = await this.prisma.user.findUnique({
      where: { email },
    });

    return user ? this.mapper.toDomain(user) : null;
  }
}
