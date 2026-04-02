import { NovaPoshtaService } from './nova-poshta.service';
export declare class NovaPoshtaController {
    private readonly np;
    constructor(np: NovaPoshtaService);
    getCities(query: string, limit?: string): Promise<{
        items: any;
    }> | {
        items: any[];
    };
    getWarehouses(cityRef?: string, cityName?: string, type?: 'warehouse' | 'postomat' | 'both', page?: string, limit?: string, streetQuery?: string): Promise<{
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
