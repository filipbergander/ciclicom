import { PartialType } from '@nestjs/mapped-types';
import { CreateCyclingProductDto } from './create-cycling-product.dto';

export class UpdateCyclingProductDto extends PartialType(CreateCyclingProductDto) {}
