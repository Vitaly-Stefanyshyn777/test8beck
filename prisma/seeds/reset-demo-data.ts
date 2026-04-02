import { PrismaClient } from '@prisma/client';
import { seedUsers } from './users.seed';
import { seedProducts } from './products.seed';
import { seedShops } from './shops.seed';
import { seedCoupons } from './seed-coupons';

const prisma = new PrismaClient();

async function main() {
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.product.deleteMany();
  await prisma.shop.deleteMany();

  await seedUsers();
  await seedShops();
  await seedProducts();
  await seedCoupons();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

