import { Controller, Get, Post, Put, Body, Param, Delete, ParseIntPipe, UseGuards } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CreateCyclingProductDto } from './dto/create-cycling-product.dto';
import { UpdateCyclingProductDto } from './dto/update-cycling-product.dto';
import {AuthGuard} from '../auth/auth.guard';
import { RoleGuard } from '../auth/role.guard';

@UseGuards(AuthGuard)
@Controller('cycling-products')
export class CyclingProductsController {
  constructor(private readonly cyclingProductsService: CyclingProductsService) {}
// Skapar en ny cykelprodukt
  @Post()
  create(@Body() createCyclingProductDto: CreateCyclingProductDto) {
    return this.cyclingProductsService.create(createCyclingProductDto);
  }
// Hämtar alla cykelprodukterna
  @Get()
  findAll() {
    return this.cyclingProductsService.findAll();
  }
// Hämtar en specifik cykelprodukt genom id
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cyclingProductsService.findOne(id);
  }
  
  // Uppdaterar en specifik cykelprodukt
  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body() updateCyclingProductDto: UpdateCyclingProductDto) {
    return this.cyclingProductsService.update(id, updateCyclingProductDto);
  }
// Tar bort en specifik cykelprodukt, bara admin som har tillgång till route för att deleta
  @UseGuards(RoleGuard) 
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cyclingProductsService.remove(id);
  }

  /*
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: string, @Body() updateCyclingProductDto: UpdateCyclingProductDto) {
    return this.cyclingProductsService.update(+id, updateCyclingProductDto);
  }*/
}
