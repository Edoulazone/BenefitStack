/*
REST endpoint to simulate a partner callback
Many external partners send webhooks via REST, keeping them REST (not GraphQL) is common
You still enforce tenant isolation here in case tokens or headers are present
*/

import { Body, Controller, Headers, HttpCode, Post, UseGuards } from '@nestjs/common';
import { JwtTenantGuard } from './common/auth/jwt-tenant.guard';
import { CurrentTenant } from './common/decorators/current-tenant.decorator';
import { ChoicesService } from './modules/choices/choices.service';

// Controllers are for REST endpoints (not GraphQL)
@Controller('webhooks')
@UseGuards(JwtTenantGuard) // still want tenant from the token/header
export class WebhookController {
  constructor(private choices: ChoicesService) {}

  // Simulate a partner marking a choice as fulfilled
  // curl -H 'Authorization: Bearer <demo>' -d '{"choiceId":"..."}' POST /webhooks/partner
  @Post('partner')
  @HttpCode(200)
  async partner(
    @CurrentTenant() tenantId: string,                 // same decorator works here
    @Headers('x-idempotency-key') _idem: string | undefined, // placeholder to discuss idempotency for webhooks
    @Body() body: any,
  ) {
    if (!body?.choiceId) return { ok: false, error: 'choiceId required' };
    const updated = await this.choices.markFulfilled(tenantId, body.choiceId);
    return { ok: true, choice: { id: updated?._id, status: updated?.status } };
  }
}