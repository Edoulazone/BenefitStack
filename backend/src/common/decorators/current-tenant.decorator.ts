import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentTenant = createParamDecorator(
    (_data: unknown, context: ExecutionContext) => {
        let req;
        
        if ((context.getType() as string) === 'graphql') {
            req = GqlExecutionContext.create(context).getContext().req;
        } else {
            req = context.switchToHttp().getRequest();
        }
        
        return req.auth?.tenantId;
    },
);