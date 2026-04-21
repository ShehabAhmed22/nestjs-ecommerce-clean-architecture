import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma/prisma.service';
import { ProductRepository } from '../../domain/repositories/product.repo';

@Injectable()
export class PrismaProductRepository extends ProductRepository {
  constructor(private prisma: PrismaService) {
    super();
  }

  async create(data: any) {
    return this.prisma.product.create({ data });
  }

  async findAll() {
    return this.prisma.product.findMany({
      include: { category: true },
    });
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
  }

  async update(id: string, data: any) {
    return this.prisma.product.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.prisma.product.delete({ where: { id } });
  }
}
