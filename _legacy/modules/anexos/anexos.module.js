"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnexosModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const anexos_service_1 = require("./anexos.service");
const anexos_controller_1 = require("./anexos.controller");
const anexos_viewer_controller_1 = require("./anexos-viewer.controller");
const anexo_entity_1 = require("./entities/anexo.entity");
const ordem_servico_entity_1 = require("../ordens/entities/ordem-servico.entity");
let AnexosModule = class AnexosModule {
};
exports.AnexosModule = AnexosModule;
exports.AnexosModule = AnexosModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([anexo_entity_1.Anexo, ordem_servico_entity_1.OrdemServico])],
        controllers: [anexos_controller_1.AnexosController, anexos_viewer_controller_1.AnexosViewerController],
        providers: [anexos_service_1.AnexosService],
    })
], AnexosModule);
//# sourceMappingURL=anexos.module.js.map