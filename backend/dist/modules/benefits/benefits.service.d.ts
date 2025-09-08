import { Model } from 'mongoose';
import { Benefit } from './benefit.schema';
export interface CreateBenefitInput {
    code: string;
    title: string;
    description?: string;
    netCost: number;
}
export declare class BenefitsService {
    private benefitModel;
    constructor(benefitModel: Model<Benefit>);
    list(tenantId: string): Promise<Benefit[]>;
    create(tenantId: string, input: CreateBenefitInput): Promise<Benefit>;
    findByCode(tenantId: string, code: string): Promise<Benefit | null>;
}
