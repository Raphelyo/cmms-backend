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
exports.OrdensService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ordem_servico_entity_1 = require("./entities/ordem-servico.entity");
let OrdensService = class OrdensService {
    constructor(repo) {
        this.repo = repo;
    }
    async create(dto) {
        const ordem = this.repo.create(dto);
        return this.repo.save(ordem);
    }
    async findAll() {
        return this.repo.find();
    }
    async findOne(id) {
        const ordem = await this.repo.findOne({ where: { id } });
        if (!ordem)
            throw new common_1.NotFoundException(`Ordem ${id} não encontrada`);
        return ordem;
    }
    async update(id, dto) {
        const ordem = await this.findOne(id);
        Object.assign(ordem, dto);
        return this.repo.save(ordem);
    }
    async remove(id) {
        const ordem = await this.findOne(id);
        return this.repo.remove(ordem);
    }
    async resumoById(id) {
        return this.repo.findOne({ where: { id } });
    }
    async resumoByCodigo(codigo_os) {
        return this.repo.findOne({ where: { codigo_os } });
    }
};
exports.OrdensService = OrdensService;
exports.OrdensService = OrdensService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ordem_servico_entity_1.OrdemServico)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], OrdensService);
//# sourceMappingURL=ordens.service.js.map