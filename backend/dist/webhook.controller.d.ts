import { ChoicesService } from './modules/choices/choices.service';
export declare class WebhookController {
    private choicesService;
    constructor(choicesService: ChoicesService);
    partner(tenantId: string, idempotencyKey: string | undefined, body: {
        choiceId?: string;
    }): Promise<{
        success: boolean;
        error: string;
        choice?: undefined;
    } | {
        success: boolean;
        choice: {
            id: any;
            status: import("./modules/choices/choice.schema").ChoiceStatus;
        };
        error?: undefined;
    }>;
}
