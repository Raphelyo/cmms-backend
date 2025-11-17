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
exports.OrdemServico = void 0;
const typeorm_1 = require("typeorm");
const equipamento_entity_1 = require("../equipamento/equipamento.entity");
let OrdemServico = class OrdemServico {
};
exports.OrdemServico = OrdemServico;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], OrdemServico.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ length: 150 }),
    __metadata("design:type", String)
], OrdemServico.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => equipamento_entity_1.Equipamento, (eq) => eq.ordens, { nullable: false, onDelete: 'RESTRICT' }),
    (0, typeorm_1.JoinColumn)({ name: 'equipamento_id' }),
    __metadata("design:type", equipamento_entity_1.Equipamento)
], OrdemServico.prototype, "equipamento", void 0);
exports.OrdemServico = OrdemServico = __decorate([
    (0, typeorm_1.Entity)({ name: 'ordem_servico' })
], OrdemServico);
//# sourceMappingURL=ordem-servico.entity.js.map