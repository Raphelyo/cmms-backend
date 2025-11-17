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
exports.Custo = void 0;
const typeorm_1 = require("typeorm");
const ordem_servico_entity_1 = require("../../ordens/entities/ordem-servico.entity");
let Custo = class Custo {
};
exports.Custo = Custo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('increment'),
    __metadata("design:type", Number)
], Custo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ordem_servico_entity_1.OrdemServico, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'os_id' }),
    __metadata("design:type", ordem_servico_entity_1.OrdemServico)
], Custo.prototype, "os", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: ['mao_obra', 'peca', 'terceiro', 'outros'] }),
    __metadata("design:type", String)
], Custo.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], Custo.prototype, "descricao", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 12, scale: 2, default: 1 }),
    __metadata("design:type", String)
], Custo.prototype, "quantidade", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 14, scale: 2 }),
    __metadata("design:type", String)
], Custo.prototype, "valor_unit", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 14, scale: 2, nullable: true }),
    __metadata("design:type", String)
], Custo.prototype, "impostos", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date', default: () => 'CURRENT_DATE' }),
    __metadata("design:type", String)
], Custo.prototype, "dt_lancamento", void 0);
exports.Custo = Custo = __decorate([
    (0, typeorm_1.Entity)({ name: 'custos_os' })
], Custo);
//# sourceMappingURL=custo.entity.js.map