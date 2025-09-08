/*
Register schema + providers
*/

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Benefit, BenefitSchema } from './benefit.schema';
import { BenefitsService } from './benefits.service';
import { BenefitsResolver } from './benefits.resolver';

@Module({
	imports: [
		MongooseModule.forFeature([{ name: Benefit.name, schema: BenefitSchema}]),
	],
	providers: [BenefitsService, BenefitsResolver],
	exports: [BenefitsService],
})
export class BenefitsModule{}