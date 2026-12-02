import { Controller, Get, Post, Put, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { CyclingProductsService } from './cycling-products.service';
import { CreateCyclingProductDto } from './dto/create-cycling-product.dto';
import { UpdateCyclingProductDto } from './dto/update-cycling-product.dto';

@Controller('cycling-products')
export class CyclingProductsController {
  constructor(private readonly cyclingProductsService: CyclingProductsService) {}

  @Post()
  create(@Body() createCyclingProductDto: CreateCyclingProductDto) {
    return this.cyclingProductsService.create(createCyclingProductDto);
  }

  @Get()
  findAll() {
    return this.cyclingProductsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: string) {
    return this.cyclingProductsService.findOne(+id);
  }
  
  // Uppdaterar cykelprodukt
  @Put(':id')
  replace(@Param('id', ParseIntPipe) id: number, @Body() updateCyclingProductDto: UpdateCyclingProductDto) {
    return this.cyclingProductsService.update(id, updateCyclingProductDto);
  }
/*
  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: string, @Body() updateCyclingProductDto: UpdateCyclingProductDto) {
    return this.cyclingProductsService.update(+id, updateCyclingProductDto);
  }*/

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.cyclingProductsService.remove(+id);
  }
}
