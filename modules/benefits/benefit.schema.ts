/*
Mongoose schema
Mutli-tenancy usually means every document carries a tenantId
Indexes matter for performance and uniqueness
*/

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Benefit extends Document {
	@Prop({ required: true}) tenantId!: string;
	@Prop({ required: true}) code!: string;
	@Prop({ required: true}) title!: string;
	@Prop() description?: string;
	@Prop({ type: Number, required: true}) netCost!: number;
}

export const BenefitSchema = SchemaFactory.createForClass(Benefit);

BenefitSchema.index({tenantId: 1, code: 1}, { unique: true});