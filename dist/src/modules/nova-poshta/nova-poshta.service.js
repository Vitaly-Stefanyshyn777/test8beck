"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NovaPoshtaService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let NovaPoshtaService = class NovaPoshtaService {
    constructor(config) {
        this.config = config;
        this.baseUrl = 'https://api.novaposhta.ua/v2.0/json/';
        this.apiKey = this.config.get('NP_API_KEY');
        if (!this.apiKey) {
            throw new common_1.InternalServerErrorException('NP_API_KEY is not configured');
        }
    }
    async call(body) {
        const res = await fetch(this.baseUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.assign({ apiKey: this.apiKey }, body)),
        });
        if (!res.ok) {
            throw new common_1.InternalServerErrorException('Nova Poshta API error');
        }
        const data = await res.json();
        if (!(data === null || data === void 0 ? void 0 : data.success)) {
            const message = Array.isArray(data === null || data === void 0 ? void 0 : data.errors) && data.errors.length
                ? data.errors.join('; ')
                : 'Nova Poshta error';
            throw new common_1.InternalServerErrorException(message);
        }
        return data;
    }
    async searchCities(query, limit = 10) {
        var _a, _b;
        const resp = await this.call({
            modelName: 'Address',
            calledMethod: 'searchSettlements',
            methodProperties: { CityName: query, Limit: limit, Page: 1 },
        });
        const items = (((_b = (_a = resp.data) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.Addresses) || []).map((c) => ({
            ref: c.DeliveryCity || c.Ref,
            name: c.Present || c.MainDescription,
            region: c.Area || c.Region,
        }));
        return { items };
    }
    async getWarehousesByCity(params) {
        const { cityRef, cityName, type = 'both', page = 1, limit = 100, streetQuery, } = params;
        const props = { Page: page, Limit: Math.min(200, Math.max(1, limit)) };
        if (cityRef)
            props.CityRef = cityRef;
        else if (cityName)
            props.CityName = cityName;
        if (type === 'postomat')
            props.IsPostomat = '1';
        if (type === 'warehouse')
            props.IsPostomat = '0';
        const resp = await this.call({
            modelName: 'AddressGeneral',
            calledMethod: 'getWarehouses',
            methodProperties: props,
        });
        const points = (resp.data || [])
            .filter((w) => {
            var _a, _b;
            return !streetQuery ||
                ((_a = w.Description) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(streetQuery.toLowerCase())) ||
                ((_b = w.ShortAddress) === null || _b === void 0 ? void 0 : _b.toLowerCase().includes(streetQuery.toLowerCase()));
        })
            .map((w) => ({
            id: w.Ref,
            name: w.Description,
            address: w.ShortAddress || w.SiteKey,
            lat: Number(w.Latitude),
            lng: Number(w.Longitude),
            isPostomat: w.IsPostomat === '1',
            cityRef: w.CityRef,
        }));
        return { points, meta: { page, limit } };
    }
};
NovaPoshtaService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], NovaPoshtaService);
exports.NovaPoshtaService = NovaPoshtaService;
//# sourceMappingURL=nova-poshta.service.js.map