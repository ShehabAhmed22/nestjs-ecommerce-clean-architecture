import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
} from '@nestjs/common';

import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';

import { JwtAuthGuard } from '../../../auth/infrastructure/guards/jwt-auth.guard';
import { RolesGuard } from '../../../auth/infrastructure/guards/roles.guard';
import { Roles } from '../../../auth/infrastructure/guards/roles.decorator';

import { CreateCategoryUseCase } from '../../application/use-cases/create-category';
import { GetAllCategoriesUseCase } from '../../application/use-cases/get-all-categories';
import { GetCategoryUseCase } from '../../application/use-cases/get-category';
import { UpdateCategoryUseCase } from '../../application/use-cases/update-category';
import { DeleteCategoryUseCase } from '../../application/use-cases/delete-category';

@ApiTags('Categories')
@Controller('categories')
export class CategoryController {
  constructor(
    private readonly create: CreateCategoryUseCase,
    private readonly getAll: GetAllCategoriesUseCase,
    private readonly getOne: GetCategoryUseCase,
    private readonly update: UpdateCategoryUseCase,
    private readonly deleteCat: DeleteCategoryUseCase,
  ) {}

  // 🔓 PUBLIC
  @Get()
  @ApiOperation({ summary: 'Get all categories' })
  getAllCategories() {
    return this.getAll.execute();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get category by id' })
  getCategory(@Param('id') id: string) {
    return this.getOne.execute(id);
  }

  // 🔐 ADMIN ONLY
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create category (ADMIN only)' })
  createCategory(@Body() dto: any, @Req() req: any) {
    return this.create.execute(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update category (ADMIN only)' })
  updateCategory(@Param('id') id: string, @Body() dto: any) {
    return this.update.execute(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete category (ADMIN only)' })
  deleteCategory(@Param('id') id: string) {
    return this.deleteCat.execute(id);
  }
}
