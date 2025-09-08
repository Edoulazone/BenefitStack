import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ChoiceStatus = 'PENDING' | 'FULFILLED';

@Schema({ timestamps: true })
export class Choice extends Document {
    @Prop({ required: true, index: true })
    tenantId!: string;
    
    @Prop({ required: true, index: true })
    userId!: string;
    
    @Prop({ required: true })
    benefitCode!: string;
    
    @Prop({ 
        required: true, 
        default: 'PENDING', 
        enum: ['PENDING', 'FULFILLED'] 
    })
    status!: ChoiceStatus;
    
    @Prop({ sparse: true })
    idempotencyKey?: string;
}

export const ChoiceSchema = SchemaFactory.createForClass(Choice);

// Index for querying user's choices
ChoiceSchema.index({ tenantId: 1, userId: 1, benefitCode: 1 });
// Idempotency: same key can't be used twice per tenant
ChoiceSchema.index({ tenantId: 1, idempotencyKey: 1 }, { unique: true, sparse: true });