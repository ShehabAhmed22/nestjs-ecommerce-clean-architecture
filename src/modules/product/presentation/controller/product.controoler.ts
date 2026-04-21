import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';

import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { JwtAuthGuard } from 'src/modules/auth/infrastructure/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/infrastructure/guards/roles.guard';
import { Roles } from 'src/shared/common/decorators/roles.decorator';

import { CreateProductUseCase } from '../../application/use-case/create-product';
import { GetAllProductsUseCase } from '../../application/use-case/get-all-product';
import { GetProductUseCase } from '../../application/use-case/get-one-product';
import { UpdateProductUseCase } from '../../application/use-case/update-product';
import { DeleteProductUseCase } from '../../application/use-case/delete-product';

@ApiTags('Products')
@Controller('products')
export class ProductController {
  constructor(
    private readonly create: CreateProductUseCase,
    private readonly getAll: GetAllProductsUseCase,
    private readonly getOne: GetProductUseCase,
    private readonly update: UpdateProductUseCase,
    private readonly remove: DeleteProductUseCase,
  ) {}

  // 🟢 PUBLIC
  @Get()
  @ApiOperation({ summary: 'Get all products' })
  getAllProducts() {
    return this.getAll.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by id' })
  getProduct(@Param('id') id: string) {
    return this.getOne.execute(id);
  }

  // 🔐 ADMIN ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create product (ADMIN only)' })
  createProduct(@Body() dto: any) {
    return this.create.execute(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product (ADMIN only)' })
  updateProduct(@Param('id') id: string, @Body() dto: any) {
    return this.update.execute(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product (ADMIN only)' })
  deleteProduct(@Param('id') id: string) {
    return this.remove.execute(id);
  }
}
