import { Resolver, Query, Mutation, Args, ObjectType, Field } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';

import { JwtTenantGuard } from '../../common/auth/jwt-tenant.guard';
import { CurrentTenant } from '../../common/decorators/current-tenant.decorator';
import { ChoicesService } from './choices.service';

@ObjectType()
class ChoiceDTO {
  @Field() id!: string;
  @Field() userId!: string;
  @Field() benefitCode!: string;
  @Field() status!: string;
}

@Resolver(() => ChoiceDTO)
@UseGuards(JwtTenantGuard)
export class ChoicesResolver {
  constructor(private readonly service: ChoicesService) {}

  @Query(() => [ChoiceDTO])
  async choices(@CurrentTenant() tenantId: string) {
    const list = await this.service.list(tenantId);
    return list.map((c: any) => ({
      id: c._id.toString(),
      userId: c.userId,
      benefitCode: c.benefitCode,
      status: c.status,
    }));
  }

  @Mutation(() => ChoiceDTO)
  async chooseBenefit(
    @CurrentTenant() tenantId: string,
    @Args('userId') userId: string,
    @Args('benefitCode') benefitCode: string,
    @Args('idempotencyKey', { nullable: true }) idempotencyKey?: string,
  ) {
    const c: any = await this.service.create(tenantId, { userId, benefitCode, idempotencyKey });
    return { id: c._id.toString(), userId: c.userId, benefitCode: c.benefitCode, status: c.status };
  }
}