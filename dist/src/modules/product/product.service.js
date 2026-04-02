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
var ProductService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ProductService = ProductService_1 = class ProductService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    resolveImageUrl(raw, baseUrl) {
        const fallback = ProductService_1.FALLBACK_IMAGE_URL;
        const url = raw && raw.trim().length > 0 ? raw.trim() : fallback;
        if (!url.includes(ProductService_1.STATIC_PREFIX))
            return url;
        if (url.startsWith('/')) {
            if (!baseUrl)
                return url;
            return `${baseUrl.replace(/\/+$/, '')}${url}`;
        }
        if (!baseUrl)
            return url;
        try {
            const u = new URL(url);
            const staticIdx = u.pathname.indexOf(ProductService_1.STATIC_PREFIX);
            const pathnameFromStatic = staticIdx >= 0 ? u.pathname.slice(staticIdx) : u.pathname;
            const normalizedBase = baseUrl.replace(/\/+$/, '');
            return `${normalizedBase}${pathnameFromStatic}${u.search || ''}${u.hash || ''}`;
        }
        catch (_a) {
            return url;
        }
    }
    async create(dto) {
        return this.prisma.product.create({
            data: dto,
        });
    }
    async findAll(query, baseUrl) {
        const page = Math.max(1, query.page || 1);
        const rawLimit = Math.max(1, query.limit || 20);
        const limit = Math.min(ProductService_1.MAX_LIMIT, rawLimit);
        const skip = (page - 1) * limit;
        const where = {};
        const categories = Array.isArray(query.category)
            ? query.category
            : query.categories || (query.category ? [query.category] : []);
        if (categories.length > 0) {
            where.category = { in: categories };
        }
        if (query.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { description: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        if (query.isActive !== undefined)
            where.isActive = query.isActive;
        if (query.isHit !== undefined)
            where.isHit = query.isHit;
        if (query.isNew !== undefined)
            where.isNew = query.isNew;
        const requireDiscount = query.hasDiscount === true;
        if (requireDiscount) {
            where.AND = [
                ...(Array.isArray(where.AND) ? where.AND : []),
                { priceOriginal: { not: null } },
            ];
        }
        const sortBy = query.sortBy || 'createdAt';
        const sortOrder = query.sortOrder || 'desc';
        let orderBy = {};
        if (sortBy === 'discountPercent') {
            orderBy = [
                { priceOriginal: 'desc' },
                { price: sortOrder === 'asc' ? 'desc' : 'asc' },
            ];
        }
        else {
            orderBy[sortBy] = sortOrder;
        }
        const [rawItems, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({
                where,
                skip,
                take: limit,
                orderBy,
            }),
            this.prisma.product.count({ where }),
        ]);
        const filtered = requireDiscount
            ? rawItems.filter((p) => p.priceOriginal != null && p.priceOriginal > p.price)
            : rawItems;
        const mapped = filtered.map((p) => (Object.assign(Object.assign({}, p), { imageUrl: this.resolveImageUrl(p.imageUrl, baseUrl), discountPercent: p.priceOriginal && p.priceOriginal > p.price
                ? Math.round((1 - p.price / p.priceOriginal) * 100)
                : 0 })));
        return {
            items: mapped,
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
            sortBy,
            sortOrder,
        };
    }
    async findOne(id, baseUrl) {
        const product = await this.prisma.product.findUnique({
            where: { id },
        });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return Object.assign(Object.assign({}, product), { imageUrl: this.resolveImageUrl(product.imageUrl, baseUrl) });
    }
    async update(id, dto) {
        const product = await this.findOne(id);
        return this.prisma.product.update({
            where: { id },
            data: dto,
        });
    }
    async remove(id) {
        const product = await this.findOne(id);
        return this.prisma.product.delete({
            where: { id },
        });
    }
    async getCategories() {
        const categories = await this.prisma.product.findMany({
            select: { category: true },
            distinct: ['category'],
            where: { category: { not: null } },
        });
        return categories.map((c) => c.category).filter(Boolean);
    }
};
ProductService.MAX_LIMIT = 100;
ProductService.FALLBACK_IMAGE_URL = 'https://picsum.photos/seed/product-fallback/800/600';
ProductService.STATIC_PREFIX = '/static/';
ProductService = ProductService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductService);
exports.ProductService = ProductService;
//# sourceMappingURL=product.service.js.map