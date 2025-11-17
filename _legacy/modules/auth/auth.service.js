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
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(users, jwt) {
        this.users = users;
        this.jwt = jwt;
    }
    async validateUser(email, senha) {
        const user = await this.users.findByEmail(email, true);
        if (!user || !user.ativo)
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        const ok = await this.users.checkPassword(senha, user.hash_senha);
        if (!ok)
            throw new common_1.UnauthorizedException('Credenciais inválidas');
        return user;
    }
    async login(email, senha) {
        var _a, _b;
        const user = await this.validateUser(email, senha);
        const payload = {
            sub: user.id,
            email: user.email,
            role: (_b = (_a = user.role) === null || _a === void 0 ? void 0 : _a.nome) !== null && _b !== void 0 ? _b : null,
        };
        const access_token = await this.jwt.signAsync(payload);
        return { access_token, user: this.users.sanitize(user) };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map