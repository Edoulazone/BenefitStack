import { BenefitsService } from './benefits.service';
export declare class BenefitDTO {
    id: string;
    code: string;
    title: string;
    description?: string;
    netCost: number;
}
export declare class CreateBenefitInput {
    code: string;
    title: string;
    description?: string;
    netCost: number;
}
export declare class BenefitsResolver {
    private readonly benefitsService;
    constructor(benefitsService: BenefitsService);
    benefits(tenantId: string): Promise<BenefitDTO[]>;
    createBenefit(tenantId: string, input: CreateBenefitInput): Promise<BenefitDTO>;
}
