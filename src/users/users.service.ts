import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  // Sparar de fält som man enbart ska kunna se i en respons, inte lösenordet
  private readonly userSelect = {
    id: true,
    name: true,
    email: true,
    role: true,
    created_at: true,
    updated_at: true,
  };

  // Skapar en ny användare
  async create(createUserDto: CreateUserDto) {
    // Hämtar ut det riktiga lösenordet innan det hashas
    const { password, ...userData } = createUserDto;

    // Hashar lösenordet innan det sparas till password_hash i databasen
    const password_hash = await bcrypt.hash(password, 10);

    // Provar skapa användare
    try {
      const newUser = await this.prismaService.user.create({
        data: { ...userData, password_hash },

        // skickar inte med lösenordet i responsen om man lyckas skapa användaren
        select: this.userSelect,
      });
      // Lyckat meddelande om användaren skapades
      return { message: 'Ny användare skapades!', user: newUser };
      
    } catch (error) {
      // Felhantering
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Användare med den här eposten finns redan...',
        );
      }
      throw error;
    }
  }

  // Hämtar alla användare
  findAll() {
    return this.prismaService.user.findMany({
      select: this.userSelect,
      orderBy: { name: 'asc' }, // Stigande ordning på namnet
    });
  }

  // Hittar en specifik användare genom id
  async findOne(id: string) {
    const user = await this.prismaService.user.findUnique({
      where: { id: id },
      select: this.userSelect,
    });
    if (!user) {
      throw new NotFoundException(
        `Användaren med id ${id} kunde inte hittas...`,
      );
    }
    return user;
  }

  // Hittar en specifik användare genom epost, för autentisering
  async findByEmail(email: string) {
    return this.prismaService.user.findUnique({
      where: { email: email },
    });
  }

  // Uppdaterar en specifik användare
  async update(id: string, updateUserDto: UpdateUserDto) {
    await this.findOne(id); // Kontrollera om användaren finns innan uppdatering

    // Validerar lösenordet om det skickas med
    const { password, ...userData } = updateUserDto;
    const data: Prisma.UserUpdateInput = { ...userData };

    // Om lösenordet skickas med i uppdateringen, hashas det innan det sparas
    if (password) {
      data.password_hash = await bcrypt.hash(password, 10);
    }

    try {
      // Uppdaterar användaren genom uuid, skickar inte med lösenordet i responsen
      return await this.prismaService.user.update({
        where: { id },
        data,
        select: this.userSelect,
      });
    } catch (error) {
      // Felhantering om man försöker ändra eposten till en som redan finns i databasen
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          `En användare med samma e-postadress finns redan.`,
        );
      }
      throw error;
    }
  }

  // Tar bort en specifik användare
  async remove(id: string) {
    await this.findOne(id); // Kontrollera om användaren finns innan borttagning

    // Tar bort genom uuid
    const deletedUser = await this.prismaService.user.delete({
      where: { id },
    });
    // Skickar bara med namnet i responsen när användaren har tagits bort
    return {
      message: `Användaren ${deletedUser.name} har tagits bort.`,
    };
  }
}
