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
exports.EquipamentoController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const equipamento_entity_1 = require("./equipamento.entity");
const swagger_1 = require("@nestjs/swagger");
const create_equipamento_dto_1 = require("./dto/create-equipamento.dto");
let EquipamentoController = class EquipamentoController {
    constructor(repo) {
        this.repo = repo;
    }
    async list() {
        return this.repo.find({ take: 50 });
    }
    async create(dto) {
        const e = this.repo.create(dto);
        return this.repo.save(e);
    }
};
exports.EquipamentoController = EquipamentoController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar equipamentos' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], EquipamentoController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar equipamento' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_equipamento_dto_1.CreateEquipamentoDto]),
    __metadata("design:returntype", Promise)
], EquipamentoController.prototype, "create", null);
exports.EquipamentoController = EquipamentoController = __decorate([
    (0, swagger_1.ApiTags)('Equipamentos'),
    (0, common_1.Controller)('equipamentos'),
    __param(0, (0, typeorm_1.InjectRepository)(equipamento_entity_1.Equipamento)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], EquipamentoController);
//# sourceMappingURL=equipamento.controller.js.map