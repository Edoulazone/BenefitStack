import { Model } from 'mongoose';
import { Choice } from './choice.schema';
export interface CreateChoiceInput {
    userId: string;
    benefitCode: string;
    idempotencyKey?: string;
}
export declare class ChoicesService {
    private choiceModel;
    constructor(choiceModel: Model<Choice>);
    list(tenantId: string): Promise<Choice[]>;
    create(tenantId: string, input: CreateChoiceInput): Promise<Choice>;
    markFulfilled(tenantId: string, choiceId: string): Promise<Choice | null>;
}
