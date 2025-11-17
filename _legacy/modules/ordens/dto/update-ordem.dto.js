"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateOrdemDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_ordem_dto_1 = require("./create-ordem.dto");
class UpdateOrdemDto extends (0, mapped_types_1.PartialType)(create_ordem_dto_1.CreateOrdemDto) {
}
exports.UpdateOrdemDto = UpdateOrdemDto;
//# sourceMappingURL=update-ordem.dto.js.map