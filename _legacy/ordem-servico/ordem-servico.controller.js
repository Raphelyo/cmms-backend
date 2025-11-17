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
exports.OrdemServicoController = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ordem_servico_entity_1 = require("./ordem-servico.entity");
const equipamento_entity_1 = require("../equipamento/equipamento.entity");
const swagger_1 = require("@nestjs/swagger");
const create_os_dto_1 = require("./dto/create-os.dto");
let OrdemServicoController = class OrdemServicoController {
    constructor(repo, eqRepo) {
        this.repo = repo;
        this.eqRepo = eqRepo;
    }
    async list() {
        return this.repo.find({ relations: ['equipamento'], take: 50 });
    }
    async create(dto) {
        const equipamento = await this.eqRepo.findOneBy({ id: dto.equipamento_id });
        if (!equipamento)
            throw new common_1.BadRequestException('Equipamento não encontrado');
        const os = this.repo.create({ titulo: dto.titulo, equipamento });
        return this.repo.save(os);
    }
};
exports.OrdemServicoController = OrdemServicoController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar ordens de serviço' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], OrdemServicoController.prototype, "list", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Criar ordem de serviço' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_os_dto_1.CreateOsDto]),
    __metadata("design:returntype", Promise)
], OrdemServicoController.prototype, "create", null);
exports.OrdemServicoController = OrdemServicoController = __decorate([
    (0, swagger_1.ApiTags)('Ordem de Serviço'),
    (0, common_1.Controller)('os'),
    __param(0, (0, typeorm_1.InjectRepository)(ordem_servico_entity_1.OrdemServico)),
    __param(1, (0, typeorm_1.InjectRepository)(equipamento_entity_1.Equipamento)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], OrdemServicoController);
//# sourceMappingURL=ordem-servico.controller.js.map