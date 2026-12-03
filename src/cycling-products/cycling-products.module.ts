import { Module } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CyclingProductsController } from './cycling-products.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [CyclingProductsController],
  providers: [CyclingProductsService, PrismaService],
})
export class CyclingProductsModule {
  id: number;
  articleNumber: string;
  name: string
  description: string;
  stock: number;
  price: number;
  storageLocation: string;
  supplier: string;
  createdAt: Date;
  updatedAt: Date;
}
