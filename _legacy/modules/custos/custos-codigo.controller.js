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
exports.CustosCodigoController = void 0;
const common_1 = require("@nestjs/common");
const custos_service_1 = require("./custos.service");
const create_custo_dto_1 = require("./dto/create-custo.dto");
let CustosCodigoController = class CustosCodigoController {
    constructor(service) {
        this.service = service;
    }
    addByCodigo(codigo_os, dto) {
        return this.service.addByCodigo(codigo_os, dto);
    }
    listByCodigo(codigo_os) {
        return this.service.listByCodigo(codigo_os);
    }
    removeByCodigo(codigo_os, id) {
        return this.service.removeByCodigo(codigo_os, id);
    }
};
exports.CustosCodigoController = CustosCodigoController;
__decorate([
    (0, common_1.Post)('por-codigo/:codigo_os'),
    __param(0, (0, common_1.Param)('codigo_os')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_custo_dto_1.CreateCustoDto]),
    __metadata("design:returntype", void 0)
], CustosCodigoController.prototype, "addByCodigo", null);
__decorate([
    (0, common_1.Get)('por-codigo/:codigo_os'),
    __param(0, (0, common_1.Param)('codigo_os')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CustosCodigoController.prototype, "listByCodigo", null);
__decorate([
    (0, common_1.Delete)('por-codigo/:codigo_os/:id'),
    __param(0, (0, common_1.Param)('codigo_os')),
    __param(1, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number]),
    __metadata("design:returntype", void 0)
], CustosCodigoController.prototype, "removeByCodigo", null);
exports.CustosCodigoController = CustosCodigoController = __decorate([
    (0, common_1.Controller)('custos'),
    __metadata("design:paramtypes", [custos_service_1.CustosService])
], CustosCodigoController);
//# sourceMappingURL=custos-codigo.controller.js.map