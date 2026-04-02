import { Controller, Get, Param, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ShopService } from './shop.service';

@ApiTags('shops')
@Controller('shops')
export class ShopController {
  constructor(private readonly shops: ShopService) {}

  @Get()
  findAll(
    @Query('minRating') minRating?: string,
    @Query('maxRating') maxRating?: string,
  ) {
    return this.shops.findAll({
      minRating: minRating !== undefined ? Number(minRating) : undefined,
      maxRating: maxRating !== undefined ? Number(maxRating) : undefined,
    });
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.shops.findOne(id);
  }
}
