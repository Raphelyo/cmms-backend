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
exports.Anexo = void 0;
const typeorm_1 = require("typeorm");
const ordem_servico_entity_1 = require("../../ordens/entities/ordem-servico.entity");
let Anexo = class Anexo {
};
exports.Anexo = Anexo;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('increment'),
    __metadata("design:type", Number)
], Anexo.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => ordem_servico_entity_1.OrdemServico, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'os_id' }),
    __metadata("design:type", ordem_servico_entity_1.OrdemServico)
], Anexo.prototype, "os", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'nome_arquivo', type: 'varchar', length: 255 }),
    __metadata("design:type", String)
], Anexo.prototype, "nome_arquivo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Anexo.prototype, "caminho", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tipo_mime', type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], Anexo.prototype, "tipo_mime", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'tamanho_bytes', type: 'bigint', nullable: true }),
    __metadata("design:type", String)
], Anexo.prototype, "tamanho_bytes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", String)
], Anexo.prototype, "hash", void 0);
__decorate([
    (0, typeorm_1.Column)({
        name: 'categoria',
        type: 'enum',
        enum: ['nf_servico', 'nf_peca', 'laudo', 'foto', 'outro'],
        nullable: true,
    }),
    __metadata("design:type", String)
], Anexo.prototype, "categoria", void 0);
exports.Anexo = Anexo = __decorate([
    (0, typeorm_1.Entity)({ name: 'anexos_os' })
], Anexo);
//# sourceMappingURL=anexo.entity.js.map