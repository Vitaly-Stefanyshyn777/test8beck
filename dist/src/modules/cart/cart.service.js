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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const luxon_1 = require("luxon");
const prisma_service_1 = require("../prisma/prisma.service");
let CartService = class CartService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(dto) {
        return this.prisma.cart.create({ data: dto, include: { items: true } });
    }
    async findOne(id) {
        const cart = await this.prisma.cart.findUnique({
            where: { id },
            include: { items: true },
        });
        if (!cart)
            throw new common_1.NotFoundException('Cart not found');
        return cart;
    }
    async upsertItem(cartId, dto) {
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
            data: Object.assign({ cartId }, dto),
        });
    }
    async updateItem(cartId, itemId, qty) {
        await this.findOne(cartId);
        return this.prisma.cartItem.update({
            where: { id: itemId },
            data: { qty },
        });
    }
    async removeItem(cartId, itemId) {
        await this.findOne(cartId);
        return this.prisma.cartItem.delete({ where: { id: itemId } });
    }
    async checkout(cartId, dto) {
        const cart = await this.prisma.cart.findUnique({
            where: { id: cartId },
            include: { items: true },
        });
        if (!cart)
            throw new common_1.NotFoundException('Cart not found');
        if (!cart.shopId)
            throw new common_1.NotFoundException('Cart shop is required');
        if (cart.items.length === 0)
            throw new common_1.NotFoundException('Cart is empty');
        const deliveryAtUTC = dto.userTimezone
            ? luxon_1.DateTime.fromISO(dto.deliveryAt, { zone: dto.userTimezone })
                .toUTC()
                .toJSDate()
            : luxon_1.DateTime.fromISO(dto.deliveryAt).toUTC().toJSDate();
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
    async reorder(orderId, targetCartId) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: { items: true },
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        const cart = targetCartId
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
};
CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
exports.CartService = CartService;
//# sourceMappingURL=cart.service.js.map