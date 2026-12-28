import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { BalanceMechanization, MechanizationSummary } from './balance-mechanization.entity';
import { BalanceMechanizationService } from './balance-mechanization.service';
import { CreateBalanceMechanizationInput, UpdateBalanceMechanizationInput } from './balance-mechanization.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('BalanceMechanizationPage')
export class BalanceMechanizationPage {
  @Field(() => Int)
  count: number;

  @Field(() => [BalanceMechanization], { nullable: 'items' })
  items: BalanceMechanization[];
}

/** RF-BAL-12: consolidación anual por UEB para el balance/tablero. */
@ObjectType('MechanizationConsolidated')
export class MechanizationConsolidated {
  @Field(() => String)
  year: string;

  @Field(() => [MechanizationSummary], { nullable: 'items' })
  uebs: MechanizationSummary[];

  @Field(() => MechanizationSummary)
  total: MechanizationSummary;
}

@Resolver(() => BalanceMechanization)
export class BalanceMechanizationResolver {
  constructor(private readonly service: BalanceMechanizationService) {}

  @Query(() => BalanceMechanizationPage, { name: 'balanceMechanizationRecords' })
  async balanceMechanizationRecords(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-BAL-12: resumen con grado de mecanización por año y UEB. */
  @Query(() => MechanizationSummary, { name: 'mechanizationSummary' })
  async mechanizationSummary(
    @Args('year', { type: () => String }) year: string,
    @Args('entityCode', { type: () => String, nullable: true }) entityCode?: string,
  ) {
    return this.service.summaryByYearUeb(year, entityCode);
  }

  /** RF-BAL-12: resumen recalculado por informe. */
  @Query(() => MechanizationSummary, { name: 'mechanizationSummaryById' })
  async mechanizationSummaryById(@Args('id', { type: () => ID }) id: string) {
    return this.service.summaryOfId(id);
  }

  /** RF-BAL-12: consolidación anual por UEB (balance C-39-03 / tablero). */
  @Query(() => MechanizationConsolidated, { name: 'mechanizationConsolidated' })
  async mechanizationConsolidated(@Args('year', { type: () => String }) year: string) {
    return this.service.consolidatedByYear(year);
  }

  @Mutation(() => BalanceMechanization, { name: 'createBalanceMechanization' })
  async createBalanceMechanization(@Args('input') input: CreateBalanceMechanizationInput) {
    return this.service.createWithValidation(input);
  }

  @Mutation(() => BalanceMechanization, { name: 'updateBalanceMechanization' })
  async updateBalanceMechanization(@Args('input') input: UpdateBalanceMechanizationInput) {
    return this.service.updateWithValidation(input);
  }

  @Mutation(() => Boolean, { name: 'deleteBalanceMechanization' })
  async deleteBalanceMechanization(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
