import { Resolver, Query, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { BalanceValidation } from './entities/balance-validation.entity';
import { BalanceValidationService } from './balance-validation.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';

@Resolver()
@UseGuards(PermissionsGuard)
export class BalanceValidationResolver {
  constructor(private readonly service: BalanceValidationService) {}

  @Query(() => String)
  async validateBalanceCrossChecks(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<string> {
    const result = await this.service.validateCrossChecks(entityCode, year);
    return JSON.stringify(result);
  }

  @Query(() => [BalanceValidation])
  async balanceValidations(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<BalanceValidation[]> {
    return this.service.getValidations(entityCode, year);
  }
}
