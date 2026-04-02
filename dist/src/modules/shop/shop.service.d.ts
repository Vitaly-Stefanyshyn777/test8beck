import { PrismaService } from '../prisma/prisma.service';
export declare class ShopService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(params?: {
        minRating?: number;
        maxRating?: number;
    }): Promise<(import("@prisma/client/runtime").GetResult<{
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
    ensureExists(id: string): Promise<import("@prisma/client/runtime").GetResult<{
        id: string;
        name: string;
        address: string;
        rating: number;
        latitude: number;
        longitude: number;
        createdAt: Date;
        updatedAt: Date;
    }, unknown, never> & {}>;
}
