import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
  }

  findAll() {
    return this.prismaService.user.findMany();
  }

  async findOne(id: number) {
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
  }

  async remove(id: number) {
  }
}
