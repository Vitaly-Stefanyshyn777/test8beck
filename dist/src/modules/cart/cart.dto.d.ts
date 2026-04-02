export declare class UpsertCartItemDto {
    productId: string;
    name: string;
    qty: number;
    price: number;
}
export declare class CreateCartDto {
    shopId?: string;
    customerEmail?: string;
    customerPhone?: string;
}
export declare class CheckoutCartDto {
    deliveryAddr: string;
    deliveryAt: string;
    userTimezone?: string;
}
export declare class ReorderDto {
    orderId: string;
}
