import { ShopService } from './shop.service';
export declare class ShopController {
    private readonly shops;
    constructor(shops: ShopService);
    findAll(minRating?: string, maxRating?: string): Promise<(import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        address: string;
        rating: number;
        latitude: number;
        longitude: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {})[]>;
    findOne(id: string): import("@prisma/client").Prisma.Prisma__ShopClient<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        address: string;
        rating: number;
        latitude: number;
        longitude: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}, never, import("@prisma/client/runtime").DefaultArgs>;
}
