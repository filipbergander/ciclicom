import { Module } from '@nestjs/common';
import { CategoryService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { PrismaService } from '../prisma/prisma.service';
@Module({
  controllers: [CategoriesController],
  providers: [CategoryService, PrismaService],
})
export class CategoriesModule {}
