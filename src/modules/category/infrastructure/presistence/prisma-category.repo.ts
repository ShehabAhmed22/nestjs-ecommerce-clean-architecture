import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma/prisma.service';
import type { CategoryRepository } from '../../domain/repositories/category.repo';

@Injectable()
export class PrismaCategoryRepository implements CategoryRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(category: any) {
    return this.prisma.category.create({ data: category });
  }

  findById(id: string) {
    return this.prisma.category.findUnique({ where: { id } });
  }

  findAll() {
    return this.prisma.category.findMany();
  }

  update(id: string, data: any) {
    return this.prisma.category.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.prisma.category.delete({ where: { id } });
  }
}
