import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';

import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { JwtAuthGuard } from 'src/modules/auth/infrastructure/guards/jwt-auth.guard';

import { CreateCartUseCase } from '../../application/use-cases/create-cart.use-case';
import { GetCartUseCase } from '../../application/use-cases/get-cart.use-case';
import { AddCartItemUseCase } from '../../application/use-cases/add-item.use-case';
import { RemoveCartItemUseCase } from '../../application/use-cases/remove-item.use-case';
import { ClearCartUseCase } from '../../application/use-cases/clear-cart.use-case';

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cart')
export class CartController {
  constructor(
    private createCart: CreateCartUseCase,
    private getCart: GetCartUseCase,
    private addItem: AddCartItemUseCase,
    private removeItem: RemoveCartItemUseCase,
    private clearCart: ClearCartUseCase,
  ) {}

  // 🟢 GET CART
  @Get()
  @ApiOperation({ summary: 'Get user cart' })
  get(@Req() req: any) {
    console.log(req.user);
    return this.getCart.execute(req.user.userId);
  }

  // 🟢 CREATE CART
  @Post()
  @ApiOperation({ summary: 'Create cart for user' })
  create(@Req() req: any) {
    return this.createCart.execute(req.user.userId);
  }

  // 🟢 ADD ITEM
  @Post('item')
  @ApiOperation({ summary: 'Add product to cart' })
  add(@Req() req: any, @Body() dto: any) {
    return this.addItem.execute(req.user.userId, dto.productId, dto.quantity);
  }

  // 🟢 REMOVE ITEM
  @Delete('item/:productId')
  @ApiOperation({ summary: 'Remove product from cart' })
  remove(@Req() req: any, @Param('productId') productId: string) {
    return this.removeItem.execute(req.user.userId, productId);
  }

  // 🟢 CLEAR CART
  @Delete()
  @ApiOperation({ summary: 'Clear cart' })
  clear(@Req() req: any) {
    return this.clearCart.execute(req.user.userId);
  }
}
