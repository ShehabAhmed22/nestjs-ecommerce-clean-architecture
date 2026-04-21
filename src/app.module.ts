import { Module } from '@nestjs/common';
import { PrismaModule } from './shared/infrastructure/database/prisma/prisma.module';
import { UserModule } from './modules/users/user.module';
import { AuthModule } from './modules/auth/auth.module';
import { CategoryModule } from './modules/category/category.module';
import { ProductModule } from './modules/product/product.module';
import { OrderModule } from './modules/order/order.module';
import { CartModule } from './modules/cart/cart.module';

@Module({
  imports: [
    PrismaModule, // 👈 مهم جدًا
    UserModule,
    AuthModule,
    CategoryModule,
    ProductModule,
    OrderModule,
    CartModule,
  ],
})
export class AppModule {}
