import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ObjectType, Field } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { JwtTenantGuard } from '../../common/auth/jwt-tenant.guard';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';
import { ChoicesService } from './choices.service';

@ObjectType()
export class ChoiceDTO {
    @Field() id!: string;
    @Field() userId!: string;
    @Field() benefitCode!: string;
    @Field() status!: string;
}

@Resolver(() => ChoiceDTO)
@UseGuards(JwtTenantGuard)
export class ChoicesResolver {
    constructor(private readonly choicesService: ChoicesService) {}

    @Query(() => [ChoiceDTO])
    async choices(@CurrentTenant() tenantId: string): Promise<ChoiceDTO[]> {
        const choices = await this.choicesService.list(tenantId);
        return choices.map(choice => ({
            id: choice._id.toString(),
            userId: choice.userId,
            benefitCode: choice.benefitCode,
            status: choice.status,
        }));
    }

    @Mutation(() => ChoiceDTO)
    async chooseBenefit(
        @CurrentTenant() tenantId: string,
        @Args('userId') userId: string,
        @Args('benefitCode') benefitCode: string,
        @Args('idempotencyKey', { nullable: true }) idempotencyKey?: string,
    ): Promise<ChoiceDTO> {
        const choice = await this.choicesService.create(tenantId, { 
            userId, 
            benefitCode, 
            idempotencyKey 
        });
        
        return {
            id: choice._id.toString(),
            userId: choice.userId,
            benefitCode: choice.benefitCode,
            status: choice.status,
        };
    }
}