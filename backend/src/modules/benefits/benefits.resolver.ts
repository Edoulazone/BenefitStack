import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { Field, Float, InputType, ObjectType } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { BenefitsService } from './benefits.service';
import { JwtTenantGuard } from '../../common/auth/jwt-tenant.guard';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';

@ObjectType()
export class BenefitDTO {
    @Field() id!: string;
    @Field() code!: string;
    @Field() title!: string;
    @Field({ nullable: true }) description?: string;
    @Field(() => Float) netCost!: number;
}

@InputType()
export class CreateBenefitInput {
    @Field() code!: string;
    @Field() title!: string;
    @Field({ nullable: true }) description?: string;
    @Field(() => Float) netCost!: number;
}

@Resolver(() => BenefitDTO)
@UseGuards(JwtTenantGuard)
export class BenefitsResolver {
    constructor(private readonly benefitsService: BenefitsService) {}

    @Query(() => [BenefitDTO])
    async benefits(@CurrentTenant() tenantId: string): Promise<BenefitDTO[]> {
        const benefits = await this.benefitsService.list(tenantId);
        return benefits.map(benefit => ({
            id: benefit._id.toString(),
            code: benefit.code,
            title: benefit.title,
            description: benefit.description,
            netCost: benefit.netCost,
        }));
    }

    @Mutation(() => BenefitDTO)
    async createBenefit(
        @CurrentTenant() tenantId: string,
        @Args('input') input: CreateBenefitInput,
    ): Promise<BenefitDTO> {
        const benefit = await this.benefitsService.create(tenantId, input);
        return {
            id: benefit._id.toString(),
            code: benefit.code,
            title: benefit.title,
            description: benefit.description,
            netCost: benefit.netCost,
        };
    }
}