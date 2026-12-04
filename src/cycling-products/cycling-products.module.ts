import { Module } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CyclingProductsController } from './cycling-products.controller';
import { PrismaService } from '../prisma/prisma.service';
import {JwtService} from '@nestjs/jwt';

@Module({
  controllers: [CyclingProductsController],
  providers: [CyclingProductsService, PrismaService, JwtService],
})
export class CyclingProductsModule {
}
