import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class CategoryService {
  constructor(private readonly prismaService: PrismaService) {}

  // Skapar en ny kategori
  async create(createCategoryDto: CreateCategoryDto) {
    try {
      return await this.prismaService.category.create({
        data: createCategoryDto,
      });
    } catch (error) {
      // Felhantering
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        // Unique constraint fel med namn på kategorin
        if (error.code === 'P2002') {
          throw new ConflictException(
            `En kategori med samma namn finns redan.`,
          );
        }
      }
      throw error;
    }
  }
  // Hämtar alla kategorier
  findAll() {
    return this.prismaService.category.findMany({
      orderBy: { name: 'asc' }, // Sorterar kategorierna i alfabetisk ordning
      include: {
        _count: {
          select: { cyclingProducts: true }, // Hämtar antalet cykelprodukter som är kopplade till varje kategori
        },
      },
    });
  }

  // Hämtar en specifik kategori genom id
  async findOne(id: number) {
    const category = await this.prismaService.category.findUnique({
      where: { id: id },
    });
    // Om inte kategorin finns -> felmeddelande med not found
    if (!category) {
      throw new NotFoundException(
        `Kategorin med id ${id} kunde inte hittas...`,
      );
    }
    return category;
  }
  // Uppdaterar en specifik kategori
  async update(id: number, updateCategoryDto: UpdateCategoryDto) {
    await this.findOne(id); // Kontrollera om kategorin finns innan uppdatering
    try {
      return await this.prismaService.category.update({
        where: { id },
        data: updateCategoryDto,
      });
    } catch (error) {
      // Felhantering
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        // Unique constraint fel med namn på kategorin, P2002 felkoden
        throw new ConflictException(`En kategori med samma namn finns redan.`);
      }
      throw error;
    }
  }

  // Tar bort en specifik kategori
  async remove(id: number) {
    await this.findOne(id); // Kontrollera om kategorin finns innan borttagning
    const deletedCategory = await this.prismaService.category.delete({
      where: { id: id },
    });
    return {
      message: `Kategorin med namnet ${deletedCategory.name} har tagits bort.`,
      category: deletedCategory,
    };
  }
}
