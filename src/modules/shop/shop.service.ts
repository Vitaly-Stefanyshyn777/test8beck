import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ShopService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(params?: { minRating?: number; maxRating?: number }) {
    const where: any = {};

    if (params?.minRating !== undefined || params?.maxRating !== undefined) {
      where.rating = {};
      if (params.minRating !== undefined) where.rating.gte = params.minRating;
      if (params.maxRating !== undefined) where.rating.lt = params.maxRating;
      if (params.maxRating === 5) where.rating.lte = 5;
    }

    return this.prisma.shop.findMany({
      where,
      orderBy: [{ rating: 'desc' }, { name: 'asc' }],
    });
  }

  findOne(id: string) {
    return this.prisma.shop.findUnique({ where: { id } });
  }

  async ensureExists(id: string) {
    const shop = await this.findOne(id);
    if (!shop) throw new NotFoundException('Shop not found');
    return shop;
  }
}
