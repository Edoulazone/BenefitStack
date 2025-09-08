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
exports.ChoicesResolver = exports.ChoiceDTO = void 0;
const graphql_1 = require("@nestjs/graphql");
const graphql_2 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const jwt_tenant_guard_1 = require("../../common/auth/jwt-tenant.guard");
const current_tenant_decorator_1 = require("../../common/decorators/current-tenant.decorator");
const choices_service_1 = require("./choices.service");
let ChoiceDTO = class ChoiceDTO {
};
exports.ChoiceDTO = ChoiceDTO;
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], ChoiceDTO.prototype, "id", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], ChoiceDTO.prototype, "userId", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], ChoiceDTO.prototype, "benefitCode", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], ChoiceDTO.prototype, "status", void 0);
exports.ChoiceDTO = ChoiceDTO = __decorate([
    (0, graphql_2.ObjectType)()
], ChoiceDTO);
let ChoicesResolver = class ChoicesResolver {
    constructor(choicesService) {
        this.choicesService = choicesService;
    }
    async choices(tenantId) {
        const choices = await this.choicesService.list(tenantId);
        return choices.map(choice => ({
            id: choice._id.toString(),
            userId: choice.userId,
            benefitCode: choice.benefitCode,
            status: choice.status,
        }));
    }
    async chooseBenefit(tenantId, userId, benefitCode, idempotencyKey) {
        const choice = await this.choicesService.create(tenantId, {
            userId,
            benefitCode,
            idempotencyKey
        });
        return {
            id: choice._id.toString(),
            userId: choice.userId,
            benefitCode: choice.benefitCode,
            status: choice.status,
        };
    }
};
exports.ChoicesResolver = ChoicesResolver;
__decorate([
    (0, graphql_1.Query)(() => [ChoiceDTO]),
    __param(0, (0, current_tenant_decorator_1.CurrentTenant)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ChoicesResolver.prototype, "choices", null);
__decorate([
    (0, graphql_1.Mutation)(() => ChoiceDTO),
    __param(0, (0, current_tenant_decorator_1.CurrentTenant)()),
    __param(1, (0, graphql_1.Args)('userId')),
    __param(2, (0, graphql_1.Args)('benefitCode')),
    __param(3, (0, graphql_1.Args)('idempotencyKey', { nullable: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ChoicesResolver.prototype, "chooseBenefit", null);
exports.ChoicesResolver = ChoicesResolver = __decorate([
    (0, graphql_1.Resolver)(() => ChoiceDTO),
    (0, common_1.UseGuards)(jwt_tenant_guard_1.JwtTenantGuard),
    __metadata("design:paramtypes", [choices_service_1.ChoicesService])
], ChoicesResolver);
//# sourceMappingURL=choices.resolver.js.map