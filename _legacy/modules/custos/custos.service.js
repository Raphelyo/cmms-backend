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
exports.CustosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const custo_entity_1 = require("./entities/custo.entity");
const ordem_servico_entity_1 = require("../ordens/entities/ordem-servico.entity");
let CustosService = class CustosService {
    constructor(repo, osRepo) {
        this.repo = repo;
        this.osRepo = osRepo;
    }
    // ============================
    // MÉTODOS POR ID (rotas aninhadas /ordens/:osId/custos)
    // ============================
    async add(osId, dto) {
        const os = await this.osRepo.findOne({ where: { id: osId } });
        if (!os)
            throw new common_1.NotFoundException('OS não encontrada');
        if (dto.quantidade <= 0)
            throw new common_1.BadRequestException('quantidade deve ser > 0');
        if (dto.valor_unit < 0)
            throw new common_1.BadRequestException('valor_unit não pode ser negativo');
        const c = this.repo.create({
            os,
            tipo: dto.tipo,
            descricao: dto.descricao,
            quantidade: String(dto.quantidade),
            valor_unit: String(dto.valor_unit),
            impostos: dto.impostos !== undefined ? String(dto.impostos) : undefined,
        });
        return this.repo.save(c);
    }
    async list(osId) {
        const os = await this.osRepo.findOne({ where: { id: osId } });
        if (!os)
            throw new common_1.NotFoundException('OS não encontrada');
        return this.repo.find({ where: { os: { id: osId } } });
    }
    async remove(osId, id) {
        const c = await this.repo.findOne({ where: { id }, relations: ['os'] });
        if (!c || c.os.id !== osId)
            throw new common_1.NotFoundException('Custo não encontrado para esta OS');
        await this.repo.remove(c);
        return { deleted: true };
    }
    // ============================
    // MÉTODOS POR codigo_os (rotas /custos/por-codigo/:codigo_os)
    // ============================
    async findOsByCodigo(codigo_os) {
        const os = await this.osRepo.findOne({ where: { codigo_os } });
        if (!os)
            throw new common_1.NotFoundException('OS não encontrada (codigo_os)');
        return os;
    }
    async addByCodigo(codigo_os, dto) {
        const os = await this.findOsByCodigo(codigo_os);
        if (dto.quantidade <= 0)
            throw new common_1.BadRequestException('quantidade deve ser > 0');
        if (dto.valor_unit < 0)
            throw new common_1.BadRequestException('valor_unit não pode ser negativo');
        const c = this.repo.create({
            os,
            tipo: dto.tipo,
            descricao: dto.descricao,
            quantidade: String(dto.quantidade),
            valor_unit: String(dto.valor_unit),
            impostos: dto.impostos !== undefined ? String(dto.impostos) : undefined,
        });
        return this.repo.save(c);
    }
    async listByCodigo(codigo_os) {
        const os = await this.findOsByCodigo(codigo_os);
        return this.repo.find({ where: { os: { id: os.id } } });
    }
    async removeByCodigo(codigo_os, id) {
        const os = await this.findOsByCodigo(codigo_os);
        const c = await this.repo.findOne({ where: { id }, relations: ['os'] });
        if (!c || c.os.id !== os.id)
            throw new common_1.NotFoundException('Custo não encontrado para esta OS (codigo_os)');
        await this.repo.remove(c);
        return { deleted: true };
    }
};
exports.CustosService = CustosService;
exports.CustosService = CustosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(custo_entity_1.Custo)),
    __param(1, (0, typeorm_1.InjectRepository)(ordem_servico_entity_1.OrdemServico)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], CustosService);
//# sourceMappingURL=custos.service.js.map