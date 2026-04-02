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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const user_service_1 = require("../user/user.service");
const prisma_service_1 = require("../prisma/prisma.service");
const auth_helpers_1 = require("../../shared/helpers/auth.helpers");
const global_config_1 = require("../../configs/global.config");
let AuthService = class AuthService {
    constructor(userService, prisma, jwtService) {
        this.userService = userService;
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async login(loginUserDTO) {
        const userData = await this.userService.findUser({
            email: loginUserDTO.email,
        });
        if (!userData) {
            throw new common_1.UnauthorizedException();
        }
        const isMatch = await auth_helpers_1.AuthHelpers.verify(loginUserDTO.password, userData.password);
        if (!isMatch) {
            throw new common_1.UnauthorizedException();
        }
        const payload = {
            id: userData.id,
            name: userData.name,
            email: userData.email,
            password: null,
        };
        const accessToken = this.jwtService.sign(payload, {
            expiresIn: global_config_1.GLOBAL_CONFIG.security.expiresIn,
        });
        return {
            user: payload,
            accessToken: accessToken,
        };
    }
    async register(user) {
        return this.userService.createUser(user);
    }
};
AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_service_1.UserService,
        prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
exports.AuthService = AuthService;
//# sourceMappingURL=auth.service.js.map