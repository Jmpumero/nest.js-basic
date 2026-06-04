
import { Controller, Get, Post, Body, Param, Delete, Patch, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { Product } from './entities/product.entity';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(
    @Query('name') name?: string
  ): Product[] {
    return this.productsService.findAll();
  }

  @Get(':id')
  
  findOne(
    @Param('id') id: string): Product {
    return this.productsService.findOne(Number(id));
  }

  @Post()
  create(@Body() body: { name: string; price: number; description?: string }): Product {
    return this.productsService.create(body);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() body: Partial<{ name: string; price: number; description?: string }>,
  ): Product {
    return this.productsService.update(Number(id), body);
  }

  @Delete(':id')
  remove(@Param('id') id: string): void {
    return this.productsService.remove(Number(id));
  }
}