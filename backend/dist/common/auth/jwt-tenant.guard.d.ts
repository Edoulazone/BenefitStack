import { CanActivate, ExecutionContext } from '@nestjs/common';
export interface AuthContext {
    tenantId: string;
    userId?: string;
    roles?: string[];
}
declare global {
    namespace Express {
        interface Request {
            auth?: AuthContext;
        }
    }
}
export declare class JwtTenantGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean;
    private getRequest;
}
