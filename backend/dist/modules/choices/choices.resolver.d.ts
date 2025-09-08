import { ChoicesService } from './choices.service';
export declare class ChoiceDTO {
    id: string;
    userId: string;
    benefitCode: string;
    status: string;
}
export declare class ChoicesResolver {
    private readonly choicesService;
    constructor(choicesService: ChoicesService);
    choices(tenantId: string): Promise<ChoiceDTO[]>;
    chooseBenefit(tenantId: string, userId: string, benefitCode: string, idempotencyKey?: string): Promise<ChoiceDTO>;
}
