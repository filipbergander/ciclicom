import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCyclingProductDto } from './dto/create-cycling-product.dto';
import { UpdateCyclingProductDto } from './dto/update-cycling-product.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CyclingProductsService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createCyclingProductDto: CreateCyclingProductDto) {
    // Kollar om kategorin först finns angiven innan en ny cykelprodukt kan skapas
    let categoryName = 'XXX';
    if (createCyclingProductDto.categoryId !== null) {
      const category = await this.prismaService.category.findUnique({
        where: { id: createCyclingProductDto.categoryId },
      });
      // Om inte kategorin finns -> felmeddelande med not found
      if (!category) {
        throw new NotFoundException(
          `Kategorin med id ${createCyclingProductDto.categoryId} kunde inte hittas...`,
        );
      }

      // Uppdatera kategorin med det faktiska namnet som finns sparat i databasen
      categoryName = category.name;
    }

    // Skapar artikelnumret utifrån kategorin och leverantören
    const articleNumber = await this.generateSkuNumber(
      categoryName,
      createCyclingProductDto.supplier,
    );
    // Skapar cykelprodukten utifrån vad som anges i bodyn
    try {
      return await this.prismaService.cyclingProduct.create({
        data: {
          ...createCyclingProductDto,
          articleNumber: articleNumber,
        },
        // Hämtar även data från kategorin och användaren som skapade cykelprodukten och visar tydligare i responsen
        /*include: {
        category:{select: {id: true, name:true}},
        updatedBy: {select: {id: true, name:true, role:true}},
      },*/
      });
    } catch (error) {
      // Felhantering
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // Unique constraint fel med artikelnummer
        if (error.code === 'P2002') {
          throw new ConflictException(
            `En cykelprodukt med samma artikelnummer finns redan.`,
          );
        }

        // Främmande nyckel fel med användar-id
        if (error.code === 'P2003') {
          throw new BadRequestException(
            `Det användar-id som angivits ${createCyclingProductDto.categoryId} finns inte...`,
          );
        }
      }
      throw error;
    }
  }

  // Hämtar alla cykelprodukterna via findMany metoden i Prisma
  findAll() {
    return this.prismaService.cyclingProduct.findMany({
      orderBy: { name: 'asc' }, // Sorterar cykelprodukterna i alfabetisk ordning
      include: {
        category: { select: { id: true, name: true } }, // Hämtar kategorin som cykelprodukten är kopplad till
      },
    })
  }

  // Hämtar en specifik cykelprodukt genom ID
  async findOne(id: number) {
    const cyclingProduct = await this.prismaService.cyclingProduct.findUnique({
      where: { id },
    });
    // Om inte cykelprodukten med angivet id finns -> felmeddelande med not found
    if (!cyclingProduct) {
      throw new NotFoundException(
        `Cykelprodukten med id ${id} kunde inte hittas...`,
      );
    }
    // Returnerar cykelprodukten om den finns
    return cyclingProduct;
  }

  // Uppdaterar en specifik cykelprodukt genom ID
  async update(id: number, updateCyclingProductDto: UpdateCyclingProductDto) {
    // Försöker först hämta produkten genom angivet id, kastar annars felmdeddelande
    await this.findOne(id);

    const updatedProduct = await this.prismaService.cyclingProduct.update({
      where: { id },
      data: updateCyclingProductDto,
    });

    // Respons tillbaka med lyckat-meddelande
    return {
      message: `Cykelprodukten uppdaterades!`,
      cyclingProduct: updatedProduct,
    };
  }

  // Tar bort en specifik cykelprodukt från databasen genom id
  async remove(id: number) {
    // Försöker först hämta produkten genom angivet id, kastar annars felmdeddelande
    await this.findOne(id);
    // Raderar produkten genom id
    const deletedProduct = await this.prismaService.cyclingProduct.delete({
      where: { id },
    });

    // Respons tillbaka med meddelande
    return {
      message: `Cykelprodukten med namnet ${deletedProduct.name} raderades`,
      cyclingProduct: deletedProduct,
    };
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
    const lastProduct = await this.prismaService.cyclingProduct.findFirst({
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
