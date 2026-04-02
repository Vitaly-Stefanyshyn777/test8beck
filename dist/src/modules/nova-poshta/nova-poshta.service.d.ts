import { ConfigService } from '@nestjs/config';
export declare class NovaPoshtaService {
    private readonly config;
    private readonly apiKey;
    private readonly baseUrl;
    constructor(config: ConfigService);
    private call;
    searchCities(query: string, limit?: number): Promise<{
        items: any;
    }>;
    getWarehousesByCity(params: {
        cityRef?: string;
        cityName?: string;
        type?: 'warehouse' | 'postomat' | 'both';
        page?: number;
        limit?: number;
        streetQuery?: string;
    }): Promise<{
        points: {
            id: any;
            name: any;
            address: any;
            lat: number;
            lng: number;
            isPostomat: boolean;
            cityRef: any;
        }[];
        meta: {
            page: number;
            limit: number;
        };
    }>;
}
