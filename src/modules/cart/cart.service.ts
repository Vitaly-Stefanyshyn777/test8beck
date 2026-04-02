import { Injectable, NotFoundException } from '@nestjs/common';
import { DateTime } from 'luxon';
import { PrismaService } from '../prisma/prisma.service';
import { CheckoutCartDto, CreateCartDto, UpsertCartItemDto } from './cart.dto';

@Injectable()
export class CartService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateCartDto) {
    return this.prisma.cart.create({ data: dto, include: { items: true } });
  }

  async findOne(id: string) {
    const cart = await this.prisma.cart.findUnique({
      where: { id },
      include: { items: true },
    });
    if (!cart) throw new NotFoundException('Cart not found');
    return cart;
  }

  async upsertItem(cartId: string, dto: UpsertCartItemDto) {
    await this.findOne(cartId);
    const existing = await this.prisma.cartItem.findFirst({
      where: { cartId, productId: dto.productId },
    });

    if (existing) {
      return this.prisma.cartItem.update({
        where: { id: existing.id },
        data: { qty: existing.qty + dto.qty, name: dto.name, price: dto.price },
      });
    }

    return this.prisma.cartItem.create({
      data: { cartId, ...dto },
    });
  }

  async updateItem(cartId: string, itemId: string, qty: number) {
    await this.findOne(cartId);
    return this.prisma.cartItem.update({
      where: { id: itemId },
      data: { qty },
    });
  }

  async removeItem(cartId: string, itemId: string) {
    await this.findOne(cartId);
    return this.prisma.cartItem.delete({ where: { id: itemId } });
  }

  async checkout(cartId: string, dto: CheckoutCartDto) {
    const cart = await this.prisma.cart.findUnique({
      where: { id: cartId },
      include: { items: true },
    });
    if (!cart) throw new NotFoundException('Cart not found');
    if (!cart.shopId) throw new NotFoundException('Cart shop is required');
    if (cart.items.length === 0) throw new NotFoundException('Cart is empty');

    const deliveryAtUTC = dto.userTimezone
      ? DateTime.fromISO(dto.deliveryAt, { zone: dto.userTimezone })
          .toUTC()
          .toJSDate()
      : DateTime.fromISO(dto.deliveryAt).toUTC().toJSDate();

    const totalPrice = cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);

    const order = await this.prisma.order.create({
      data: {
        shopId: cart.shopId,
        customerEmail: cart.customerEmail,
        customerPhone: cart.customerPhone,
        deliveryAddr: dto.deliveryAddr,
        deliveryAtUTC,
        totalPrice,
        items: {
          create: cart.items.map((i) => ({
            productId: i.productId,
            name: i.name,
            qty: i.qty,
            price: i.price,
          })),
        },
      },
      include: { shop: true, items: { include: { product: true } } },
    });

    await this.prisma.cartItem.deleteMany({ where: { cartId } });
    await this.prisma.cart.update({
      where: { id: cartId },
      data: { deliveryAddr: dto.deliveryAddr, deliveryAtUTC, totalPrice },
    });

    return order;
  }

  async reorder(orderId: string, targetCartId?: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) throw new NotFoundException('Order not found');

    const cart =
      targetCartId
        ? await this.findOne(targetCartId)
        : await this.prisma.cart.create({ data: { shopId: order.shopId }, include: { items: true } });

    for (const item of order.items) {
      await this.upsertItem(cart.id, {
        productId: item.productId,
        name: item.name,
        qty: item.qty,
        price: item.price,
      });
    }

    return this.findOne(cart.id);
  }
}

