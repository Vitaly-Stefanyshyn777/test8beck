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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NovaPoshtaController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nova_poshta_service_1 = require("./nova-poshta.service");
let NovaPoshtaController = class NovaPoshtaController {
    constructor(np) {
        this.np = np;
    }
    getCities(query, limit) {
        if (!query || !query.trim()) {
            return { items: [] };
        }
        const lim = Math.min(50, Math.max(1, Number(limit) || 10));
        return this.np.searchCities(query.trim(), lim);
    }
    getWarehouses(cityRef, cityName, type, page, limit, streetQuery) {
        const p = Math.max(1, Number(page) || 1);
        const lim = Math.min(200, Math.max(1, Number(limit) || 100));
        return this.np.getWarehousesByCity({
            cityRef,
            cityName,
            type,
            page: p,
            limit: lim,
            streetQuery,
        });
    }
};
__decorate([
    (0, common_1.Get)('cities'),
    __param(0, (0, common_1.Query)('query')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], NovaPoshtaController.prototype, "getCities", null);
__decorate([
    (0, common_1.Get)('warehouses'),
    __param(0, (0, common_1.Query)('cityRef')),
    __param(1, (0, common_1.Query)('cityName')),
    __param(2, (0, common_1.Query)('type')),
    __param(3, (0, common_1.Query)('page')),
    __param(4, (0, common_1.Query)('limit')),
    __param(5, (0, common_1.Query)('streetQuery')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String]),
    __metadata("design:returntype", void 0)
], NovaPoshtaController.prototype, "getWarehouses", null);
NovaPoshtaController = __decorate([
    (0, swagger_1.ApiTags)('nova-poshta'),
    (0, common_1.Controller)('nova-poshta'),
    __metadata("design:paramtypes", [nova_poshta_service_1.NovaPoshtaService])
], NovaPoshtaController);
exports.NovaPoshtaController = NovaPoshtaController;
//# sourceMappingURL=nova-poshta.controller.js.map