"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ShopService = class ShopService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(params) {
        const where = {};
        if ((params === null || params === void 0 ? void 0 : params.minRating) !== undefined || (params === null || params === void 0 ? void 0 : params.maxRating) !== undefined) {
            where.rating = {};
            if (params.minRating !== undefined)
                where.rating.gte = params.minRating;
            if (params.maxRating !== undefined)
                where.rating.lt = params.maxRating;
            if (params.maxRating === 5)
                where.rating.lte = 5;
        }
        return this.prisma.shop.findMany({
            where,
            orderBy: [{ rating: 'desc' }, { name: 'asc' }],
        });
    }
    findOne(id) {
        return this.prisma.shop.findUnique({ where: { id } });
    }
    async ensureExists(id) {
        const shop = await this.findOne(id);
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return shop;
    }
};
ShopService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ShopService);
exports.ShopService = ShopService;
//# sourceMappingURL=shop.service.js.map