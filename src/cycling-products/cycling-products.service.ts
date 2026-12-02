import { Injectable } from '@nestjs/common';
import { CreateCyclingProductDto } from './dto/create-cycling-product.dto';
import { UpdateCyclingProductDto } from './dto/update-cycling-product.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CyclingProductsService {
  constructor(private prisma: PrismaService) {  }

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

  // Skapar ett unikt artikelnummer till cykelprodukter, så kallat SKU (stock keeping unit), baserat på kategorin och leverantören
  private async generateSkuNumber(
  categoryName: string,
  supplier: string,
): Promise<string> {
  const toCode = (text: string) =>
    text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // Gör om Å, Ä, Ö till A, O
      .replace(/[^a-zA-Z]/g, '')
      .slice(0, 3) // Tar de första tre bokstäverna
      .toUpperCase() // Stora bokstäver
      .padEnd(3, 'X');

// Prefixet som blir de tre första bokstäverna i kategorin och leverantören
  const prefix = `${toCode(categoryName)}-${toCode(supplier)}-`;

  // Hittar det senaste artikelnumret med desc som börjar med prefixet
  const lastProduct = await this.prisma.cyclingProduct.findFirst({
    where: { articleNumber: { startsWith: prefix } },
    orderBy: { articleNumber: 'desc' },
    select: { articleNumber: true },
  });

// Lägger på 1 till det nya artikelnumret
  const nextNumber = lastProduct
    ? parseInt(lastProduct.articleNumber.split('-')[2], 10) + 1
    : 1;

    // Skickar tillbaka det nya artikelnumret när en ny cykelprodukt skapas
  return `${prefix}${String(nextNumber).padStart(4, '0')}`;
}
}
