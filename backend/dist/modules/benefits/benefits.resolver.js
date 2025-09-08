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
exports.BenefitsResolver = exports.CreateBenefitInput = exports.BenefitDTO = void 0;
const graphql_1 = require("@nestjs/graphql");
const graphql_2 = require("@nestjs/graphql");
const common_1 = require("@nestjs/common");
const benefits_service_1 = require("./benefits.service");
const jwt_tenant_guard_1 = require("../../common/auth/jwt-tenant.guard");
const current_tenant_decorator_1 = require("../../common/decorators/current-tenant.decorator");
let BenefitDTO = class BenefitDTO {
};
exports.BenefitDTO = BenefitDTO;
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], BenefitDTO.prototype, "id", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], BenefitDTO.prototype, "code", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], BenefitDTO.prototype, "title", void 0);
__decorate([
    (0, graphql_2.Field)({ nullable: true }),
    __metadata("design:type", String)
], BenefitDTO.prototype, "description", void 0);
__decorate([
    (0, graphql_2.Field)(() => graphql_2.Float),
    __metadata("design:type", Number)
], BenefitDTO.prototype, "netCost", void 0);
exports.BenefitDTO = BenefitDTO = __decorate([
    (0, graphql_2.ObjectType)()
], BenefitDTO);
let CreateBenefitInput = class CreateBenefitInput {
};
exports.CreateBenefitInput = CreateBenefitInput;
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], CreateBenefitInput.prototype, "code", void 0);
__decorate([
    (0, graphql_2.Field)(),
    __metadata("design:type", String)
], CreateBenefitInput.prototype, "title", void 0);
__decorate([
    (0, graphql_2.Field)({ nullable: true }),
    __metadata("design:type", String)
], CreateBenefitInput.prototype, "description", void 0);
__decorate([
    (0, graphql_2.Field)(() => graphql_2.Float),
    __metadata("design:type", Number)
], CreateBenefitInput.prototype, "netCost", void 0);
exports.CreateBenefitInput = CreateBenefitInput = __decorate([
    (0, graphql_2.InputType)()
], CreateBenefitInput);
let BenefitsResolver = class BenefitsResolver {
    constructor(benefitsService) {
        this.benefitsService = benefitsService;
    }
    async benefits(tenantId) {
        const benefits = await this.benefitsService.list(tenantId);
        return benefits.map(benefit => ({
            id: benefit._id.toString(),
            code: benefit.code,
            title: benefit.title,
            description: benefit.description,
            netCost: benefit.netCost,
        }));
    }
    async createBenefit(tenantId, input) {
        const benefit = await this.benefitsService.create(tenantId, input);
        return {
            id: benefit._id.toString(),
            code: benefit.code,
            title: benefit.title,
            description: benefit.description,
            netCost: benefit.netCost,
        };
    }
};
exports.BenefitsResolver = BenefitsResolver;
__decorate([
    (0, graphql_1.Query)(() => [BenefitDTO]),
    __param(0, (0, current_tenant_decorator_1.CurrentTenant)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BenefitsResolver.prototype, "benefits", null);
__decorate([
    (0, graphql_1.Mutation)(() => BenefitDTO),
    __param(0, (0, current_tenant_decorator_1.CurrentTenant)()),
    __param(1, (0, graphql_1.Args)('input')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, CreateBenefitInput]),
    __metadata("design:returntype", Promise)
], BenefitsResolver.prototype, "createBenefit", null);
exports.BenefitsResolver = BenefitsResolver = __decorate([
    (0, graphql_1.Resolver)(() => BenefitDTO),
    (0, common_1.UseGuards)(jwt_tenant_guard_1.JwtTenantGuard),
    __metadata("design:paramtypes", [benefits_service_1.BenefitsService])
], BenefitsResolver);
//# sourceMappingURL=benefits.resolver.js.map