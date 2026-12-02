import { Injectable } from '@nestjs/common';
import { CreateCyclingProductDto } from './dto/create-cycling-product.dto';
import { UpdateCyclingProductDto } from './dto/update-cycling-product.dto';

@Injectable()
export class CyclingProductsService {
  create(createCyclingProductDto: CreateCyclingProductDto) {
    return 'This action adds a new cyclingProduct';
  }

  findAll() {
    return `This action returns all cyclingProducts`;
  }

  findOne(id: number) {
    return `This action returns a #${id} cyclingProduct`;
  }

  update(id: number, updateCyclingProductDto: UpdateCyclingProductDto) {
    return `This action updates a #${id} cyclingProduct`;
  }

  remove(id: number) {
    return `This action removes a #${id} cyclingProduct`;
  }
}
