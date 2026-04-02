import { CouponService } from './coupon.service';
export declare class CouponController {
    private readonly coupons;
    constructor(coupons: CouponService);
    listActive(): Promise<{
        id: string;
        code: string;
        description: string;
        discountPercent: number;
        discountAmount: number;
        startsAt: Date;
        endsAt: Date;
        imageUrl: string;
        appliesToProductId: string;
        appliesToCategory: string;
    }[]>;
    validate(code: string, total?: string, cartId?: string): Promise<{
        discountPercent: number;
        discountAmount: number;
        id: string;
        description: string;
        imageUrl: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        code: string;
        startsAt: Date;
        endsAt: Date;
        maxRedemptions: number;
        usedRedemptions: number;
        minOrderTotal: number;
        appliesToProductId: string;
        appliesToCategory: string;
    }>;
}
