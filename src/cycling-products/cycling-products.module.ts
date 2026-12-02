import { Module } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CyclingProductsController } from './cycling-products.controller';

@Module({
  controllers: [CyclingProductsController],
  providers: [CyclingProductsService],
})
export class CyclingProductsModule {}
