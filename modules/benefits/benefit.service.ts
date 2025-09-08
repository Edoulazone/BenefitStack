/*
Database operations
Services hold domain and DB calls
Filter tenantId on reads, updates and deletes
*/

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Benefit } from './benefit.schema';

@Injectable()
export class BenefitsService {
	constructor (@InjectModel(Benefit.name) private model: Model<Benefit>) {}

	list(tenantId: string) {
		return this.model.find({ tenantId }).learn().exec();
	}

	create(tenantId: string, input: { code: string; title: string; description?: string; netCost: number }) {
		return this.model.create({ ...input, tenantId });
	}
}