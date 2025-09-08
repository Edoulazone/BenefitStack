import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Choice } from './choice.schema';

export interface CreateChoiceInput {
    userId: string;
    benefitCode: string;
    idempotencyKey?: string;
}

@Injectable()
export class ChoicesService {
    constructor(
        @InjectModel(Choice.name) private choiceModel: Model<Choice>
    ) {}

    async list(tenantId: string): Promise<Choice[]> {
        return this.choiceModel.find({ tenantId }).lean().exec();
    }

    async create(tenantId: string, input: CreateChoiceInput): Promise<Choice> {
        // Idempotency check
        if (input.idempotencyKey) {
            const existing = await this.choiceModel.findOne({ 
                tenantId, 
                idempotencyKey: input.idempotencyKey 
            }).lean().exec();
            
            if (existing) {
                return existing;
            }
        }

        return this.choiceModel.create({
            ...input,
            tenantId,
            status: 'PENDING',
        });
    }

    async markFulfilled(tenantId: string, choiceId: string): Promise<Choice | null> {
        return this.choiceModel.findOneAndUpdate(
            { _id: choiceId, tenantId },
            { status: 'FULFILLED' },
            { new: true }
        ).lean().exec();
    }
}