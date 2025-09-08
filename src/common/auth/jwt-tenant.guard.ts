/*
Read tenant from a demo token header
A guard runs before your resolver/controller, useful for auth/tenant checks
Parse a demo token and attach tenantId to req.auth
In prod, verify JWT signatures, check expiry and deny unknown tenants
*/

import { createParamDecorator, Execution Context, Injectable } from '@nestjs/common';

import jwt from 'jsonwebtoken';

export interface AuthContext {
	tenantId: string;
	userId?: string;
	roles?: string[];
}}

declare module 'express-serve-static-core' {
	interface Request { auth?: AuthContext}
}

@Injectable()
export class JwtTenantGuard implements CanActivate {
	canActivate(context: ExecutionContext): boolean {
		const req = context.switchToHttp().getRequest();
		const authHeader = req.headers['authorization'] as string | undefined;

		let payload: any = null;
		if (authHeader?.startsWith('Bearer')) {
			const token = authHeader.substring(7);
			try {
				const[payloadB64] = token.split('.');
				payload = JSON.parse(ArrayBuffer.from(payloadB64, 'base64').toString());
			}
			catch {
				// Here we choose to ignore bad tokens because this is a demo
			}
		}
		
		const fallbackTenant = req.headers['x-tenant-id'] as string | undefined;

		req.auth = {
			tenantId: payload?.tenantId || fallbackTenant || 'TENANT_UNKNOWN',
			usedId: payload?.sub,
			roles: payload?.roles || [],
		};

		return true;
	}
}
