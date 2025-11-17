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
exports.DashboardService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const ordem_servico_entity_1 = require("../ordens/entities/ordem-servico.entity");
const ciclo_entity_1 = require("../ciclos/entities/ciclo.entity");
let DashboardService = class DashboardService {
    constructor(ordemRepo, cicloRepo) {
        this.ordemRepo = ordemRepo;
        this.cicloRepo = cicloRepo;
    }
    async getResumo() {
        const totalOrdens = await this.ordemRepo.count();
        const abertas = await this.ordemRepo.count({ where: { status: ordem_servico_entity_1.StatusOrdem.ABERTA } });
        const emAndamento = await this.ordemRepo.count({ where: { status: ordem_servico_entity_1.StatusOrdem.EM_ANDAMENTO } });
        const fechadas = await this.ordemRepo.count({ where: { status: ordem_servico_entity_1.StatusOrdem.FECHADA } });
        const proximos30dias = await this.cicloRepo.count({
            where: { dt_proxima_execucao: (0, typeorm_2.Between)(new Date(), this.addDays(30)) },
        });
        const proximos90dias = await this.cicloRepo.count({
            where: { dt_proxima_execucao: (0, typeorm_2.Between)(new Date(), this.addDays(90)) },
        });
        return {
            ordens: { total: totalOrdens, abertas, emAndamento, fechadas },
            ciclos: { proximos30dias, proximos90dias },
        };
    }
    addDays(days) {
        const d = new Date();
        d.setDate(d.getDate() + days);
        return d;
    }
};
exports.DashboardService = DashboardService;
exports.DashboardService = DashboardService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(ordem_servico_entity_1.OrdemServico)),
    __param(1, (0, typeorm_1.InjectRepository)(ciclo_entity_1.Ciclo)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], DashboardService);
//# sourceMappingURL=dashboard.service.js.map