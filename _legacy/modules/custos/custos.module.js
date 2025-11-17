"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CustosModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const custos_service_1 = require("./custos.service");
const custos_controller_1 = require("./custos.controller");
const custos_codigo_controller_1 = require("./custos-codigo.controller");
const custo_entity_1 = require("./entities/custo.entity");
const ordem_servico_entity_1 = require("../ordens/entities/ordem-servico.entity");
let CustosModule = class CustosModule {
};
exports.CustosModule = CustosModule;
exports.CustosModule = CustosModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([custo_entity_1.Custo, ordem_servico_entity_1.OrdemServico])],
        controllers: [custos_controller_1.CustosController, custos_codigo_controller_1.CustosCodigoController],
        providers: [custos_service_1.CustosService],
    })
], CustosModule);
//# sourceMappingURL=custos.module.js.map