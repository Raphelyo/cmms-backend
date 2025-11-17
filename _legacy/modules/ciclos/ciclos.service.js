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
exports.CiclosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ciclo_entity_1 = require("./entities/ciclo.entity");
let CiclosService = class CiclosService {
    constructor(repo) {
        this.repo = repo;
    }
    addDays(base, days) {
        const d = new Date(base);
        d.setDate(d.getDate() + days);
        return d;
    }
    calcProxima(ultima, periodDias) {
        const base = ultima !== null && ultima !== void 0 ? ultima : new Date();
        return this.addDays(base, periodDias);
    }
    async create(dto) {
        var _a;
        const ultima = dto.dt_ultima_execucao ? new Date(dto.dt_ultima_execucao) : null;
        const proxima = this.calcProxima(ultima, dto.periodicidade_dias);
        const ciclo = this.repo.create({
            descricao: dto.descricao,
            periodicidade_dias: dto.periodicidade_dias,
            dt_ultima_execucao: ultima,
            dt_proxima_execucao: proxima,
            ativo: (_a = dto.ativo) !== null && _a !== void 0 ? _a : true,
        });
        return this.repo.save(ciclo);
    }
    findAll() {
        return this.repo.find({ order: { dt_proxima_execucao: 'ASC' } });
    }
    async findOne(id) {
        const c = await this.repo.findOne({ where: { id } });
        if (!c)
            throw new common_1.NotFoundException('Ciclo não encontrado');
        return c;
    }
    async proximos(dias = 30) {
        const now = new Date();
        const fim = this.addDays(now, dias);
        return this.repo.find({
            where: { ativo: true, dt_proxima_execucao: (0, typeorm_2.Between)(now, fim) },
            order: { dt_proxima_execucao: 'ASC' },
        });
    }
    async update(id, dto) {
        var _a;
        const ciclo = await this.findOne(id);
        if (dto.descricao !== undefined)
            ciclo.descricao = dto.descricao;
        if (dto.periodicidade_dias !== undefined)
            ciclo.periodicidade_dias = dto.periodicidade_dias;
        if (dto.ativo !== undefined)
            ciclo.ativo = dto.ativo;
        if (dto.dt_ultima_execucao !== undefined) {
            ciclo.dt_ultima_execucao = dto.dt_ultima_execucao ? new Date(dto.dt_ultima_execucao) : null;
        }
        if (dto.dt_ultima_execucao !== undefined || dto.periodicidade_dias !== undefined) {
            const ultima = (_a = ciclo.dt_ultima_execucao) !== null && _a !== void 0 ? _a : null;
            const period = ciclo.periodicidade_dias;
            ciclo.dt_proxima_execucao = this.calcProxima(ultima, period);
        }
        return this.repo.save(ciclo);
    }
    async remove(id) {
        const ciclo = await this.findOne(id);
        await this.repo.remove(ciclo);
        return { ok: true };
    }
    async executar(id, data) {
        const ciclo = await this.findOne(id);
        const efetiva = data ? new Date(data) : new Date();
        ciclo.dt_ultima_execucao = efetiva;
        ciclo.dt_proxima_execucao = this.calcProxima(efetiva, ciclo.periodicidade_dias);
        return this.repo.save(ciclo);
    }
};
exports.CiclosService = CiclosService;
exports.CiclosService = CiclosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ciclo_entity_1.Ciclo)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], CiclosService);
//# sourceMappingURL=ciclos.service.js.map