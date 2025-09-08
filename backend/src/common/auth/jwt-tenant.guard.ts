import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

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

@Injectable()
export class JwtTenantGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean {
        const req = this.getRequest(context);
        const authHeader = req.headers['authorization'] as string | undefined;

        let payload: any = null;
        if (authHeader?.startsWith('Bearer ')) {
            const token = authHeader.substring(7);
            try {
                // DEMO ONLY: In production, use proper JWT verification
                const [, payloadB64] = token.split('.');
                payload = JSON.parse(Buffer.from(payloadB64, 'base64').toString());
            } catch {
                // Silently fail for demo
            }
        }

        // Fallback to header for testing
        const fallbackTenant = req.headers['x-tenant-id'] as string | undefined;

        req.auth = {
            tenantId: payload?.tenantId || fallbackTenant || 'demo-tenant',
            userId: payload?.sub,
            roles: payload?.roles || [],
        };

        return true;
    }

    private getRequest(context: ExecutionContext) {
    if ((context.getType() as string) === 'graphql') {
        return GqlExecutionContext.create(context).getContext().req;
    }
    return context.switchToHttp().getRequest();
}
}