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
var OrderService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const luxon_1 = require("luxon");
let OrderService = OrderService_1 = class OrderService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createOrder(dto) {
        const shop = await this.prisma.shop.findUnique({
            where: { id: dto.shopId },
        });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        const deliveryAtUTC = dto.userTimezone
            ? luxon_1.DateTime.fromISO(dto.deliveryAt, { zone: dto.userTimezone })
                .toUTC()
                .toJSDate()
            : luxon_1.DateTime.fromISO(dto.deliveryAt).toUTC().toJSDate();
        return this.prisma
            .$transaction([
            this.prisma.order.create({
                data: {
                    shopId: dto.shopId,
                    customerEmail: dto.customerEmail,
                    customerPhone: dto.customerPhone,
                    totalPrice: dto.totalPrice,
                    deliveryAddr: dto.deliveryAddr,
                    deliveryAtUTC: deliveryAtUTC,
                    items: {
                        create: dto.items.map((i) => ({
                            productId: i.productId,
                            name: i.name,
                            qty: i.qty,
                            price: i.price,
                        })),
                    },
                },
                include: { shop: true, items: { include: { product: true } } },
            }),
        ])
            .then(([order]) => order);
    }
    async findAll(params) {
        const page = Math.max(1, params.page || 1);
        const rawLimit = Math.max(1, params.limit || 20);
        const limit = Math.min(OrderService_1.MAX_LIMIT, rawLimit);
        const skip = (page - 1) * limit;
        const [items, total] = await this.prisma.$transaction([
            this.prisma.order.findMany({
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: { shop: true, items: { include: { product: true } } },
            }),
            this.prisma.order.count(),
        ]);
        return {
            items,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        };
    }
    async findOne(id) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: { shop: true, items: { include: { product: true } } },
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        return order;
    }
    async findHistory(query) {
        const where = {};
        if (query.orderId)
            where.id = query.orderId;
        if (query.customerEmail)
            where.customerEmail = query.customerEmail;
        if (query.customerPhone)
            where.customerPhone = query.customerPhone;
        const items = await this.prisma.order.findMany({
            where,
            orderBy: { createdAt: 'desc' },
            include: { shop: true, items: { include: { product: true } } },
        });
        return { items, total: items.length };
    }
};
OrderService.MAX_LIMIT = 100;
OrderService = OrderService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrderService);
exports.OrderService = OrderService;
//# sourceMappingURL=order.service.js.map