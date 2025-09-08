import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Choice } from './choice.schema';

@Injectable()
export class ChoicesService {
  constructor(@InjectModel(Choice.name) private model: Model<Choice>) {}

  list(tenantId: string) {
    return this.model.find({ tenantId }).lean().exec();
  }

  async create(tenantId: string, input: { userId: string; benefitCode: string; idempotencyKey?: string }) {
    // Idempotency: if idempotencyKey present and already used, return existing record
    if (input.idempotencyKey) {
      const existing = await this.model.findOne({ tenantId, idempotencyKey: input.idempotencyKey });
      if (existing) return existing;
    }
    return this.model.create({ ...input, tenantId, status: 'PENDING' });
  }

  markFulfilled(tenantId: string, choiceId: string) {
    return this.model.findOneAndUpdate(
      { _id: choiceId, tenantId },
      { status: 'FULFILLED' },
      { new: true }, // return the updated doc
    );
  }
}