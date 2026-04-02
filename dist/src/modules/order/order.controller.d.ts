import { OrderService } from './order.service';
import { CreateOrderDto, OrderHistoryQueryDto, PaginationQueryDto } from './order.dto';
export declare class OrderController {
    private readonly orders;
    constructor(orders: OrderService);
    create(dto: CreateOrderDto): Promise<{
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
    findAll(query: PaginationQueryDto): Promise<{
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
}
