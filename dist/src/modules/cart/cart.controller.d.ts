import { CartService } from './cart.service';
import { CheckoutCartDto, CreateCartDto, ReorderDto, UpsertCartItemDto } from './cart.dto';
export declare class CartController {
    private readonly cart;
    constructor(cart: CartService);
    create(dto: CreateCartDto): Promise<{
        items: (import("@prisma/client/runtime").GetResult<{
            id: string;
            cartId: string;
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
        deliveryAddr: string;
        deliveryAtUTC: Date;
        totalPrice: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    findOne(id: string): Promise<{
        items: (import("@prisma/client/runtime").GetResult<{
            id: string;
            cartId: string;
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
        deliveryAddr: string;
        deliveryAtUTC: Date;
        totalPrice: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
    addItem(id: string, dto: UpsertCartItemDto): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        cartId: string;
        productId: string;
        name: string;
        qty: number;
        price: number;
    }, unknown, never> & {}>;
    updateItem(id: string, itemId: string, qty: number): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        cartId: string;
        productId: string;
        name: string;
        qty: number;
        price: number;
    }, unknown, never> & {}>;
    removeItem(id: string, itemId: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        cartId: string;
        productId: string;
        name: string;
        qty: number;
        price: number;
    }, unknown, never> & {}>;
    checkout(id: string, dto: CheckoutCartDto): Promise<{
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
    reorder(dto: ReorderDto, cartId?: string): Promise<{
        items: (import("@prisma/client/runtime").GetResult<{
            id: string;
            cartId: string;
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
        deliveryAddr: string;
        deliveryAtUTC: Date;
        totalPrice: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
}
