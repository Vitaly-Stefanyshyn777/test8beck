import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedCoupons(): Promise<void> {
  const coupons = [
    {
      code: 'WELCOME10',
      description: '-10% на перше замовлення',
      discountPercent: 10,
      imageUrl:
        'https://picsum.photos/seed/coupon-welcome10/1200/600',
      isActive: true,
    },
    {
      code: 'FREESHIP',
      description: 'Безкоштовна доставка (еквівалент 100 грн)',
      discountAmount: 100,
      imageUrl:
        'https://picsum.photos/seed/coupon-freeship/1200/600',
      isActive: true,
    },
    {
      code: 'PIZZA15',
      description: '-15% на категорію Піца',
      discountPercent: 15,
      appliesToCategory: 'Піца',
      imageUrl:
        'https://picsum.photos/seed/coupon-pizza15/1200/600',
      isActive: true,
    },
  ] as const;

  for (const c of coupons) {
    await prisma.coupon.upsert({
      where: { code: c.code },
      update: { ...c },
      create: { ...c },
    });
  }
}

async function main() {
  await seedCoupons();
  // eslint-disable-next-line no-console
  console.log('✅ Seeded demo coupons (TS)');
}

if (require.main === module) {
  main()
    .catch((e) => {
      // eslint-disable-next-line no-console
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
