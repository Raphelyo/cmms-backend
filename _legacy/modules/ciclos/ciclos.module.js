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
exports.CiclosModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const ciclos_service_1 = require("./ciclos.service");
const ciclos_controller_1 = require("./ciclos.controller");
const ciclo_entity_1 = require("./entities/ciclo.entity");
let CiclosModule = class CiclosModule {
    constructor() {
        console.log('>>> CiclosModule carregado');
    }
};
exports.CiclosModule = CiclosModule;
exports.CiclosModule = CiclosModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([ciclo_entity_1.Ciclo])],
        controllers: [ciclos_controller_1.CiclosController],
        providers: [ciclos_service_1.CiclosService],
    }),
    __metadata("design:paramtypes", [])
], CiclosModule);
//# sourceMappingURL=ciclos.module.js.map