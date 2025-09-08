import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Benefit extends Document {
    @Prop({ required: true, index: true })
    tenantId!: string;
    
    @Prop({ required: true })
    code!: string;
    
    @Prop({ required: true })
    title!: string;
    
    @Prop()
    description?: string;
    
    @Prop({ type: Number, required: true, min: 0 })
    netCost!: number;
}

export const BenefitSchema = SchemaFactory.createForClass(Benefit);

// Compound index: unique codes per tenant
BenefitSchema.index({ tenantId: 1, code: 1 }, { unique: true });