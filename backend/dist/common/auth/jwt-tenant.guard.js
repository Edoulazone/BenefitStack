"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JwtTenantGuard = void 0;
const common_1 = require("@nestjs/common");
const graphql_1 = require("@nestjs/graphql");
let JwtTenantGuard = class JwtTenantGuard {
    canActivate(context) {
        const req = this.getRequest(context);
        const authHeader = req.headers['authorization'];
        let payload = null;
        if (authHeader?.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            try {
                const [, payloadB64] = token.split('.');
                payload = JSON.parse(Buffer.from(payloadB64, 'base64').toString());
            }
            catch {
            }
        }
        const fallbackTenant = req.headers['x-tenant-id'];
        req.auth = {
            tenantId: payload?.tenantId || fallbackTenant || 'demo-tenant',
            userId: payload?.sub,
            roles: payload?.roles || [],
        };
        return true;
    }
    getRequest(context) {
        if (context.getType() === 'graphql') {
            return graphql_1.GqlExecutionContext.create(context).getContext().req;
        }
        return context.switchToHttp().getRequest();
    }
};
exports.JwtTenantGuard = JwtTenantGuard;
exports.JwtTenantGuard = JwtTenantGuard = __decorate([
    (0, common_1.Injectable)()
], JwtTenantGuard);
//# sourceMappingURL=jwt-tenant.guard.js.map