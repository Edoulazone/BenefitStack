import {  Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ChoiceStatus = 'PENDING' | 'FULFILLED';

@Schema({ timestamps: true })
export class Choice extends Document {
	@Prop({ required: true }) tenantId!: string;
	@Prop({ required: true }) userId!: string;
	@Prop({ required: true }) benefitCode!: string;
	@Prop({ required: 'PENDING' }) status!: ChoiceStatus;
	@Prop() idempotencyKey?: string;
}

export const ChoiceSchema = SchemaFactory.createForClass(Choice);

ChoiceSchema.index({ tenantId: 1, userId: 1, benefitCode: 1 })
ChoiceSchema.index({ tenantId: 1, idempotencyKey: 1 }, { unique: true, sparse: true})