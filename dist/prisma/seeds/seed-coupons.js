"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedCoupons = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedCoupons() {
    const coupons = [
        {
            code: 'WELCOME10',
            description: '-10% на перше замовлення',
            discountPercent: 10,
            imageUrl: 'https://picsum.photos/seed/coupon-welcome10/1200/600',
            isActive: true,
        },
        {
            code: 'FREESHIP',
            description: 'Безкоштовна доставка (еквівалент 100 грн)',
            discountAmount: 100,
            imageUrl: 'https://picsum.photos/seed/coupon-freeship/1200/600',
            isActive: true,
        },
        {
            code: 'PIZZA15',
            description: '-15% на категорію Піца',
            discountPercent: 15,
            appliesToCategory: 'Піца',
            imageUrl: 'https://picsum.photos/seed/coupon-pizza15/1200/600',
            isActive: true,
        },
    ];
    for (const c of coupons) {
        await prisma.coupon.upsert({
            where: { code: c.code },
            update: Object.assign({}, c),
            create: Object.assign({}, c),
        });
    }
}
exports.seedCoupons = seedCoupons;
async function main() {
    await seedCoupons();
    console.log('✅ Seeded demo coupons (TS)');
}
if (require.main === module) {
    main()
        .catch((e) => {
        console.error(e);
        process.exit(1);
    })
        .finally(async () => {
        await prisma.$disconnect();
    });
}
//# sourceMappingURL=seed-coupons.js.map