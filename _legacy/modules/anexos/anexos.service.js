"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnexosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const fs_1 = require("fs");
const path = __importStar(require("path"));
const anexo_entity_1 = require("./entities/anexo.entity");
const ordem_servico_entity_1 = require("../ordens/entities/ordem-servico.entity");
let AnexosService = class AnexosService {
    constructor(repo, osRepo) {
        this.repo = repo;
        this.osRepo = osRepo;
        this.baseDir = process.env.UPLOAD_DIR || 'uploads/anexos';
    }
    async ensureDir(dir) {
        await fs_1.promises.mkdir(dir, { recursive: true });
    }
    async add(osId, file, categoria) {
        if (!file)
            throw new common_1.BadRequestException('Arquivo é obrigatório');
        const os = await this.osRepo.findOne({ where: { id: osId } });
        if (!os)
            throw new common_1.NotFoundException('OS não encontrada');
        const folderName = os.codigo_os || String(osId);
        const destFolder = path.join(this.baseDir, folderName);
        await this.ensureDir(destFolder);
        const safeName = file.originalname.replace(/[^\w.\-]+/g, '_');
        const finalName = `${Date.now()}_${safeName}`;
        const finalPath = path.join(destFolder, finalName);
        const relPath = path.relative(process.cwd(), finalPath);
        if (file.buffer) {
            await fs_1.promises.writeFile(finalPath, file.buffer);
        }
        else if (file.path) {
            await fs_1.promises.rename(file.path, finalPath);
        }
        else {
            throw new common_1.BadRequestException('Arquivo inválido (sem buffer ou caminho)');
        }
        const anexo = this.repo.create({
            os,
            nome_arquivo: file.originalname,
            caminho: relPath.replace(/\\/g, '/'),
            tipo_mime: file.mimetype,
            tamanho_bytes: String(file.size),
            categoria,
        });
        return this.repo.save(anexo);
    }
    async list(osId) {
        const os = await this.osRepo.findOne({ where: { id: osId } });
        if (!os)
            throw new common_1.NotFoundException('OS não encontrada');
        return this.repo.find({ where: { os: { id: osId } } });
    }
    async getFile(osId, id) {
        const anexo = await this.repo.findOne({ where: { id }, relations: ['os'] });
        if (!anexo || anexo.os.id !== osId)
            throw new common_1.NotFoundException('Anexo não encontrado para esta OS');
        const abs = path.isAbsolute(anexo.caminho)
            ? anexo.caminho
            : path.join(process.cwd(), anexo.caminho);
        return { anexo, abs };
    }
    async remove(osId, id) {
        const { anexo, abs } = await this.getFile(osId, id);
        try {
            await fs_1.promises.unlink(abs);
        }
        catch { }
        await this.repo.remove(anexo);
        return { deleted: true };
    }
    // === Suporte ao viewer: busca por ID sem exigir osId ===
    async getFileForViewer(id) {
        const anexo = await this.repo.findOne({ where: { id }, relations: ['os'] });
        if (!anexo)
            throw new common_1.NotFoundException('Anexo não encontrado');
        const abs = path.isAbsolute(anexo.caminho)
            ? anexo.caminho
            : path.join(process.cwd(), anexo.caminho);
        return { anexo, abs };
    }
};
exports.AnexosService = AnexosService;
exports.AnexosService = AnexosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(anexo_entity_1.Anexo)),
    __param(1, (0, typeorm_1.InjectRepository)(ordem_servico_entity_1.OrdemServico)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AnexosService);
//# sourceMappingURL=anexos.service.js.map