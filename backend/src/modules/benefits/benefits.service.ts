import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Benefit } from './benefit.schema';

export interface CreateBenefitInput {
    code: string;
    title: string;
    description?: string;
    netCost: number;
}

@Injectable()
export class BenefitsService {
    constructor(
        @InjectModel(Benefit.name) private benefitModel: Model<Benefit>
    ) {}

    async list(tenantId: string): Promise<Benefit[]> {
        return this.benefitModel.find({ tenantId }).lean().exec();
    }

    async create(tenantId: string, input: CreateBenefitInput): Promise<Benefit> {
        return this.benefitModel.create({ ...input, tenantId });
    }

    async findByCode(tenantId: string, code: string): Promise<Benefit | null> {
        return this.benefitModel.findOne({ tenantId, code }).lean().exec();
    }
}