import { Body, Controller, Headers, HttpCode, Post, UseGuards } from '@nestjs/common';
import { JwtTenantGuard } from './common/auth/jwt-tenant.guard';
import { CurrentTenant } from './common/decorators/current-tenant.decorator';
import { ChoicesService } from './modules/choices/choices.service';

@Controller('webhooks')
@UseGuards(JwtTenantGuard)
export class WebhookController {
    constructor(private choicesService: ChoicesService) {}

    @Post('partner')
    @HttpCode(200)
    async partner(
        @CurrentTenant() tenantId: string,
        @Headers('x-idempotency-key') idempotencyKey: string | undefined,
        @Body() body: { choiceId?: string },
    ) {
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
}