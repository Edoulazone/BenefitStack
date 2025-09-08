/*
Grab tenant in resolvers
Keeps resolvers methods clean: no need to read headers manually each time
You can build more decorators later(@CurrentUser(), @RequireRole('admin'), ...)
*/

import { createParamDecorator, ExecutionContext} from '@nestjs/common';

export const CurrentTenant = createParamDecorator((_data, ctx: ExecutionContext) => {
	const req = ctx.switchToHttp().getRequest();
	return req.auth?.tenantId;
});