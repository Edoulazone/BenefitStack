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
exports.WebhookController = void 0;
const common_1 = require("@nestjs/common");
const jwt_tenant_guard_1 = require("./common/auth/jwt-tenant.guard");
const current_tenant_decorator_1 = require("./common/decorators/current-tenant.decorator");
const choices_service_1 = require("./modules/choices/choices.service");
let WebhookController = class WebhookController {
    constructor(choicesService) {
        this.choicesService = choicesService;
    }
    async partner(tenantId, idempotencyKey, body) {
        if (!body?.choiceId) {
            return { success: false, error: 'choiceId is required' };
        }
        const updated = await this.choicesService.markFulfilled(tenantId, body.choiceId);
        if (!updated) {
            return { success: false, error: 'Choice not found or already fulfilled' };
        }
        return {
            success: true,
            choice: {
                id: updated._id.toString(),
                status: updated.status
            }
        };
    }
};
exports.WebhookController = WebhookController;
__decorate([
    (0, common_1.Post)('partner'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, current_tenant_decorator_1.CurrentTenant)()),
    __param(1, (0, common_1.Headers)('x-idempotency-key')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], WebhookController.prototype, "partner", null);
exports.WebhookController = WebhookController = __decorate([
    (0, common_1.Controller)('webhooks'),
    (0, common_1.UseGuards)(jwt_tenant_guard_1.JwtTenantGuard),
    __metadata("design:paramtypes", [choices_service_1.ChoicesService])
], WebhookController);
//# sourceMappingURL=webhook.controller.js.map