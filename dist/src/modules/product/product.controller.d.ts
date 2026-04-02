import { ProductService } from './product.service';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './product.dto';
export declare class ProductController {
    private readonly products;
    constructor(products: ProductService);
    create(dto: CreateProductDto): Promise<import("@prisma/client/runtime").GetResult<{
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
    }, unknown, never> & {}>;
    getCategories(): Promise<string[]>;
    findAll(query: ProductQueryDto, req: any): Promise<{
        items: {
            imageUrl: string;
            discountPercent: number;
            id: string;
            name: string;
            description: string;
            price: number;
            priceOriginal: number;
            category: string;
            isActive: boolean;
            isHit: boolean;
            isNew: boolean;
            createdAt: Date;
            updatedAt: Date;
        }[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
        sortBy: "name" | "price" | "createdAt" | "discountPercent";
        sortOrder: "asc" | "desc";
    }>;
    findOne(id: string, req: any): Promise<{
        imageUrl: string;
        id: string;
        name: string;
        description: string;
        price: number;
        priceOriginal: number;
        category: string;
        isActive: boolean;
        isHit: boolean;
        isNew: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateProductDto): Promise<import("@prisma/client/runtime").GetResult<{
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
    }, unknown, never> & {}>;
    remove(id: string): Promise<import("@prisma/client/runtime").GetResult<{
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
    }, unknown, never> & {}>;
}
