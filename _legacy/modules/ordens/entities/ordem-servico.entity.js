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
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdemServico = exports.StatusOrdem = void 0;
const typeorm_1 = require("typeorm");
const equipamento_entity_1 = require("../../equipamentos/entities/equipamento.entity");
var StatusOrdem;
(function (StatusOrdem) {
    StatusOrdem["ABERTA"] = "aberta";
    StatusOrdem["EM_ANDAMENTO"] = "em_andamento";
    StatusOrdem["AGUARDANDO"] = "aguardando";
    StatusOrdem["FECHADA"] = "fechada";
    StatusOrdem["CANCELADA"] = "cancelada";
})(StatusOrdem || (exports.StatusOrdem = StatusOrdem = {}));
let OrdemServico = class OrdemServico {
};
exports.OrdemServico = OrdemServico;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], OrdemServico.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'codigo_os', type: 'varchar', length: 30, unique: true }),
    __metadata("design:type", String)
], OrdemServico.prototype, "codigo_os", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], OrdemServico.prototype, "descricao", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: StatusOrdem,
        default: StatusOrdem.ABERTA,
    }),
    __metadata("design:type", String)
], OrdemServico.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], OrdemServico.prototype, "dt_criacao", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'timestamp',
        default: () => 'CURRENT_TIMESTAMP',
        onUpdate: 'CURRENT_TIMESTAMP',
    }),
    __metadata("design:type", Date)
], OrdemServico.prototype, "dt_atualizacao", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => equipamento_entity_1.Equipamento, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'equipamento_id' }),
    __metadata("design:type", typeof (_a = typeof equipamento_entity_1.Equipamento !== "undefined" && equipamento_entity_1.Equipamento) === "function" ? _a : Object)
], OrdemServico.prototype, "equipamento", void 0);
exports.OrdemServico = OrdemServico = __decorate([
    (0, typeorm_1.Entity)('ordens_servico')
], OrdemServico);
//# sourceMappingURL=ordem-servico.entity.js.map