/*
GraphQL endpoints for Benefits
GraphQL resolvers = controller methods for GraphQL
DTO classes (with decorators) define the schema
Nest auto-generates schema.gql
*/

import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Field, Float, InputType, ObjectType } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';

import { BenefitsService } from './benefit.service';
import { JwtTenantGuard } from '../../src/common/auth/jwt-tenant.guard';
import { CurrentTenant } from '../../src/common/decorators/current-tenant.decorator';

@ObjectType()
class BenefitDTO {
	@Field() id!: string;
	@Field() code!: string;
	@Field() title!: string;
	@Field({ nullable: true }) description?: string;
	@Field(() => Float) netCost!: number;
}

@InputType()
class CreateBenefitInput {
	@Field() code!: string;
	@Field() title!: string;
	@Field({ nullable: true }) description?: string;
	@Field(() => Float) netCost!: number;
}

@Resolver(() => BenefitDTO)
@UseGuards(JwtTenantGuard)
export class BenefitsResolver {
	constructor(private readonly service: BenefitsService) {}

	@Query(() => [BenefitDTO])
	async benefits(@CurrentTenant() tenantId: string) {
		const list = await this.service.list(tenantId);
		return list.map((b: any) => ({
			id: b._id.toString(),
			code: b.code,
			title: b.title,
			description: b.description,
			netCost: b.netCost,
		}));
	}

	@Mutation(() => BenefitDTO)
	async createBenefit(
		@CurrentTenant() tenantId: string,
		@Args('input') input: CreateBenefitInput,
	) {
		const created: any = await this.service.create(tenantId, input);
		return {
			id: created._id.toString(),
			code: created.code,
			title: created.title,
			description: created.description,
			netCost: created.netCost,
		};
	}
}