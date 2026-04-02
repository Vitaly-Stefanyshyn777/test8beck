import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CartService } from './cart.service';
import { CheckoutCartDto, CreateCartDto, ReorderDto, UpsertCartItemDto } from './cart.dto';

@ApiTags('cart')
@Controller('cart')
export class CartController {
  constructor(private readonly cart: CartService) {}

  @Post()
  create(@Body() dto: CreateCartDto) {
    return this.cart.create(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cart.findOne(id);
  }

  @Post(':id/items')
  addItem(@Param('id') id: string, @Body() dto: UpsertCartItemDto) {
    return this.cart.upsertItem(id, dto);
  }

  @Patch(':id/items/:itemId')
  updateItem(@Param('id') id: string, @Param('itemId') itemId: string, @Body('qty') qty: number) {
    return this.cart.updateItem(id, itemId, Number(qty));
  }

  @Delete(':id/items/:itemId')
  removeItem(@Param('id') id: string, @Param('itemId') itemId: string) {
    return this.cart.removeItem(id, itemId);
  }

  @Post(':id/checkout')
  checkout(@Param('id') id: string, @Body() dto: CheckoutCartDto) {
    return this.cart.checkout(id, dto);
  }

  @Post('reorder')
  reorder(@Body() dto: ReorderDto, @Query('cartId') cartId?: string) {
    return this.cart.reorder(dto.orderId, cartId);
  }
}

