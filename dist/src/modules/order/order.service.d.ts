import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, OrderHistoryQueryDto } from './order.dto';
export declare class OrderService {
    private readonly prisma;
    private static readonly MAX_LIMIT;
    constructor(prisma: PrismaService);
    createOrder(dto: CreateOrderDto): Promise<{
        shop: import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            address: string;
            rating: number;
            latitude: number;
            longitude: number;
            createdAt: Date;
            updatedAt: Date;
        }, unknown, never> & {};
        items: ({
            product: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                description: string;
                price: number;
                priceOriginal: number;
                category: string;
                imageUrl: string;
                isActive: boolean;
                isHit: boolean;
                isNew: boolean;
                createdAt: Date;
                updatedAt: Date;
            }, unknown, never> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            orderId: string;
            productId: string;
            name: string;
            qty: number;
            price: number;
        }, unknown, never> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        shopId: string;
        customerEmail: string;
        customerPhone: string;
        totalPrice: number;
        deliveryAddr: string;
        deliveryAtUTC: Date;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    findAll(params: {
        page?: number;
        limit?: number;
    }): Promise<{
        items: ({
            shop: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                address: string;
                rating: number;
                latitude: number;
                longitude: number;
                createdAt: Date;
                updatedAt: Date;
            }, unknown, never> & {};
            items: ({
                product: import("@prisma/client/runtime").GetResult<{
                    id: string;
                    name: string;
                    description: string;
                    price: number;
                    priceOriginal: number;
                    category: string;
                    imageUrl: string;
                    isActive: boolean;
                    isHit: boolean;
                    isNew: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                }, unknown, never> & {};
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                orderId: string;
                productId: string;
                name: string;
                qty: number;
                price: number;
            }, unknown, never> & {})[];
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            shopId: string;
            customerEmail: string;
            customerPhone: string;
            totalPrice: number;
            deliveryAddr: string;
            deliveryAtUTC: Date;
            createdAt: Date;
            updatedAt: Date;
        }, unknown, never> & {})[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: string): Promise<{
        shop: import("@prisma/client/runtime").GetResult<{
            id: string;
            name: string;
            address: string;
            rating: number;
            latitude: number;
            longitude: number;
            createdAt: Date;
            updatedAt: Date;
        }, unknown, never> & {};
        items: ({
            product: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                description: string;
                price: number;
                priceOriginal: number;
                category: string;
                imageUrl: string;
                isActive: boolean;
                isHit: boolean;
                isNew: boolean;
                createdAt: Date;
                updatedAt: Date;
            }, unknown, never> & {};
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            orderId: string;
            productId: string;
            name: string;
            qty: number;
            price: number;
        }, unknown, never> & {})[];
    } & import("@prisma/client/runtime").GetResult<{
        id: string;
        shopId: string;
        customerEmail: string;
        customerPhone: string;
        totalPrice: number;
        deliveryAddr: string;
        deliveryAtUTC: Date;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    findHistory(query: OrderHistoryQueryDto): Promise<{
        items: ({
            shop: import("@prisma/client/runtime").GetResult<{
                id: string;
                name: string;
                address: string;
                rating: number;
                latitude: number;
                longitude: number;
                createdAt: Date;
                updatedAt: Date;
            }, unknown, never> & {};
            items: ({
                product: import("@prisma/client/runtime").GetResult<{
                    id: string;
                    name: string;
                    description: string;
                    price: number;
                    priceOriginal: number;
                    category: string;
                    imageUrl: string;
                    isActive: boolean;
                    isHit: boolean;
                    isNew: boolean;
                    createdAt: Date;
                    updatedAt: Date;
                }, unknown, never> & {};
            } & import("@prisma/client/runtime").GetResult<{
                id: string;
                orderId: string;
                productId: string;
                name: string;
                qty: number;
                price: number;
            }, unknown, never> & {})[];
        } & import("@prisma/client/runtime").GetResult<{
            id: string;
            shopId: string;
            customerEmail: string;
            customerPhone: string;
            totalPrice: number;
            deliveryAddr: string;
            deliveryAtUTC: Date;
            createdAt: Date;
            updatedAt: Date;
        }, unknown, never> & {})[];
        total: number;
    }>;
}
