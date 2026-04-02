export declare class CreateProductDto {
    name: string;
    description?: string;
    price: number;
    priceOriginal?: number;
    category?: string;
    imageUrl?: string;
    isActive?: boolean;
    isHit?: boolean;
    isNew?: boolean;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    priceOriginal?: number;
    category?: string;
    imageUrl?: string;
    isActive?: boolean;
    isHit?: boolean;
    isNew?: boolean;
}
export declare class ProductQueryDto {
    page: number;
    limit: number;
    category?: string;
    categories?: string[];
    search?: string;
    isActive?: boolean;
    isHit?: boolean;
    isNew?: boolean;
    hasDiscount?: boolean;
    sortBy?: 'price' | 'createdAt' | 'name' | 'discountPercent';
    sortOrder?: 'asc' | 'desc';
}
