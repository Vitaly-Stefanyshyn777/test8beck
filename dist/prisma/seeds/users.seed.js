"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedUsers = void 0;
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function seedUsers() {
    console.log('👤 Seeding users...');
    console.log('✅ Users seeded');
}
exports.seedUsers = seedUsers;
exports.default = seedUsers;
//# sourceMappingURL=users.seed.js.map