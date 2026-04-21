import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/infrastructure/database/prisma/prisma.service';
import { OrderRepository } from '../../domain/repositories/order.repo';

@Injectable()
export class PrismaOrderRepository extends OrderRepository {
  constructor(private prisma: PrismaService) {
    super();
  }

  create(data: any) {
    const { userId, orderItems, totalAmount } = data;

    return this.prisma.order.create({
      data: {
        totalAmount,

        // ✅ مهم جدًا: connect user
        user: {
          connect: {
            id: userId,
          },
        },

        orderItems: {
          create: orderItems,
        },
      },
      include: {
        orderItems: true,
      },
    });
  }

  findAll() {
    return this.prisma.order.findMany({
      include: { orderItems: true, user: true },
    });
  }

  findById(id: string) {
    return this.prisma.order.findUnique({
      where: { id },
      include: { orderItems: true },
    });
  }

  update(id: string, data: any) {
    return this.prisma.order.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    await this.prisma.order.delete({ where: { id } });
  }
}
