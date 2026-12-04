import { Module } from '@nestjs/common';
import { CategoryService } from './categories.service';
import { CategoriesController } from './categories.controller';
import { PrismaService } from '../prisma/prisma.service';
import {JwtService} from '@nestjs/jwt';

@Module({
  controllers: [CategoriesController],
  providers: [CategoryService, PrismaService, JwtService],
})
export class CategoriesModule {}
