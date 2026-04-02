export declare class CreateOrderItemDto {
    productId: string;
    name: string;
    qty: number;
    price: number;
}
export declare class CreateOrderDto {
    shopId: string;
    customerEmail?: string;
    customerPhone?: string;
    deliveryAddr: string;
    deliveryAt: string;
    userTimezone?: string;
    items: CreateOrderItemDto[];
    totalPrice: number;
}
export declare class PaginationQueryDto {
    page: number;
    limit: number;
}
export declare class OrderHistoryQueryDto {
    customerEmail?: string;
    customerPhone?: string;
    orderId?: string;
}
