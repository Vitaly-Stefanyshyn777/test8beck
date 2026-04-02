"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const users_seed_1 = require("./users.seed");
const products_seed_1 = require("./products.seed");
const shops_seed_1 = require("./shops.seed");
const seed_coupons_1 = require("./seed-coupons");
const prisma = new client_1.PrismaClient();
async function main() {
    await prisma.cartItem.deleteMany();
    await prisma.cart.deleteMany();
    await prisma.orderItem.deleteMany();
    await prisma.order.deleteMany();
    await prisma.coupon.deleteMany();
    await prisma.product.deleteMany();
    await prisma.shop.deleteMany();
    await (0, users_seed_1.seedUsers)();
    await (0, shops_seed_1.seedShops)();
    await (0, products_seed_1.seedProducts)();
    await (0, seed_coupons_1.seedCoupons)();
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=reset-demo-data.js.map