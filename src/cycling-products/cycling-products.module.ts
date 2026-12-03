import { Module } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CyclingProductsController } from './cycling-products.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [CyclingProductsController],
  providers: [CyclingProductsService, PrismaService],
})
export class CyclingProductsModule {
}
