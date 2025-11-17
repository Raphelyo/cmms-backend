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
exports.EquipamentosController = void 0;
const common_1 = require("@nestjs/common");
const equipamentos_service_1 = require("./equipamentos.service");
const create_equipamento_dto_1 = require("./dto/create-equipamento.dto");
const update_equipamento_dto_1 = require("./dto/update-equipamento.dto");
const roles_decorator_1 = require("../auth/roles.decorator");
const role_enum_1 = require("../auth/role.enum");
let EquipamentosController = class EquipamentosController {
    constructor(equipamentosService) {
        this.equipamentosService = equipamentosService;
    }
    create(dto) {
        return this.equipamentosService.create(dto);
    }
    findAll() {
        return this.equipamentosService.findAll();
    }
    findOne(id) {
        return this.equipamentosService.findOne(+id);
    }
    update(id, dto) {
        return this.equipamentosService.update(+id, dto);
    }
    remove(id) {
        return this.equipamentosService.remove(+id);
    }
    // 🔒 Endpoint protegido por Role Admin
    findAdminStuff() {
        return { msg: 'Liberado para admin!' };
    }
};
exports.EquipamentosController = EquipamentosController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_equipamento_dto_1.CreateEquipamentoDto]),
    __metadata("design:returntype", void 0)
], EquipamentosController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EquipamentosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EquipamentosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_equipamento_dto_1.UpdateEquipamentoDto]),
    __metadata("design:returntype", void 0)
], EquipamentosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], EquipamentosController.prototype, "remove", null);
__decorate([
    (0, roles_decorator_1.Roles)(role_enum_1.Role.Admin),
    (0, common_1.Get)('somente-admin'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], EquipamentosController.prototype, "findAdminStuff", null);
exports.EquipamentosController = EquipamentosController = __decorate([
    (0, common_1.Controller)('equipamentos'),
    __metadata("design:paramtypes", [equipamentos_service_1.EquipamentosService])
], EquipamentosController);
//# sourceMappingURL=equipamentos.controller.js.map