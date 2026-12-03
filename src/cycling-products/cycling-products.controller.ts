import { Controller, Get, Post, Put, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CreateCyclingProductDto } from './dto/create-cycling-product.dto';
import { UpdateCyclingProductDto } from './dto/update-cycling-product.dto';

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
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.cyclingProductsService.findOne(+id);
  }
  
  // Uppdaterar en specifik cykelprodukt
  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body() updateCyclingProductDto: UpdateCyclingProductDto) {
    return this.cyclingProductsService.update(id, updateCyclingProductDto);
  }
// Tar bort en specifik cykelprodukt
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
