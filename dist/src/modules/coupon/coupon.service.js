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
exports.CouponService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CouponService = class CouponService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async listActive() {
        const now = new Date();
        return this.prisma.coupon.findMany({
            where: {
                isActive: true,
                AND: [
                    { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
                    { OR: [{ endsAt: null }, { endsAt: { gte: now } }] },
                ],
            },
            orderBy: { createdAt: 'desc' },
            select: {
                id: true,
                code: true,
                description: true,
                discountPercent: true,
                discountAmount: true,
                startsAt: true,
                endsAt: true,
                imageUrl: true,
                appliesToProductId: true,
                appliesToCategory: true,
            },
        });
    }
    async validate(code, opts) {
        var _a;
        const now = new Date();
        const coupon = await this.prisma.coupon.findUnique({ where: { code } });
        if (!coupon || !coupon.isActive)
            throw new common_1.NotFoundException('Coupon not found');
        if (coupon.startsAt && coupon.startsAt > now)
            throw new common_1.BadRequestException('Coupon not started');
        if (coupon.endsAt && coupon.endsAt < now)
            throw new common_1.BadRequestException('Coupon expired');
        if (coupon.maxRedemptions &&
            coupon.usedRedemptions >= coupon.maxRedemptions)
            throw new common_1.BadRequestException('Coupon usage limit reached');
        if (coupon.minOrderTotal && ((_a = opts === null || opts === void 0 ? void 0 : opts.total) !== null && _a !== void 0 ? _a : 0) < coupon.minOrderTotal)
            throw new common_1.BadRequestException('Order total is below minimum');
        if ((opts === null || opts === void 0 ? void 0 : opts.cartId) && (coupon.appliesToCategory || coupon.appliesToProductId)) {
            const cart = await this.prisma.cart.findUnique({
                where: { id: opts.cartId },
                include: { items: { include: { product: true } } },
            });
            if (!cart)
                throw new common_1.NotFoundException('Cart not found');
            const hasEligibleItem = cart.items.some((item) => {
                var _a;
                if (coupon.appliesToProductId)
                    return item.productId === coupon.appliesToProductId;
                if (coupon.appliesToCategory)
                    return ((_a = item.product) === null || _a === void 0 ? void 0 : _a.category) === coupon.appliesToCategory;
                return true;
            });
            if (!hasEligibleItem) {
                throw new common_1.BadRequestException('Coupon is not applicable to cart items');
            }
        }
        const discountPercent = coupon.discountPercent || 0;
        const discountAmount = coupon.discountAmount || 0;
        return Object.assign(Object.assign({}, coupon), { discountPercent, discountAmount });
    }
};
CouponService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CouponService);
exports.CouponService = CouponService;
//# sourceMappingURL=coupon.service.js.map