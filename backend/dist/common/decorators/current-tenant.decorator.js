"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentTenant = void 0;
const common_1 = require("@nestjs/common");
const graphql_1 = require("@nestjs/graphql");
exports.CurrentTenant = (0, common_1.createParamDecorator)((_data, context) => {
    let req;
    if (context.getType() === 'graphql') {
        req = graphql_1.GqlExecutionContext.create(context).getContext().req;
    }
    else {
        req = context.switchToHttp().getRequest();
    }
    return req.auth?.tenantId;
});
//# sourceMappingURL=current-tenant.decorator.js.map