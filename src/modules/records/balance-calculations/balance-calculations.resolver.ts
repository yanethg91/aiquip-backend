import { Args, Field, InputType, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { BalanceCalculationsService, BalancePlanInput } from './balance-calculations.service';
import {
  BalanceFreezeState,
  BalanceModel1Totals,
  BalanceModel2Projection,
  BalanceValidationsResult,
} from './balance-calculations.types';

/** Argumentos del año plan para la proyección del Modelo 2 (RF-BAL-04/05/06/07). */
@InputType('BalancePlanInput')
export class BalancePlanInputGql implements BalancePlanInput {
  @Field(() => Number, { nullable: true })
  valorProduccionPlan?: number;

  @Field(() => Number, { nullable: true })
  trabajadoresPromedioPlan?: number;

  @Field(() => Number, { nullable: true })
  valorMecanizadoPlan?: number;

  @Field(() => Number, { nullable: true })
  maquinasBasicasPlan?: number;

  @Field(() => Number, { nullable: true })
  incrementoEEHP?: number;

  @Field(() => Number, { nullable: true })
  incrementoEEMB?: number;

  @Field(() => Number, { nullable: true })
  incrementoUP?: number;

  @Field(() => Number, { nullable: true })
  incrementoCT?: number;

  @Field(() => Number, { nullable: true })
  pctMTP?: number;

  @Field(() => Number, { nullable: true })
  pctRG?: number;

  @Field(() => Number, { nullable: true })
  pctROT?: number;

  @Field(() => Number, { nullable: true })
  pctFO?: number;

  @Field(() => Number, { nullable: true })
  pctLL?: number;

  @Field(() => Number, { nullable: true })
  pctOC?: number;
}

@ObjectType('BalanceFreezeResult')
export class BalanceFreezeResult {
  @Field(() => Boolean)
  frozen: boolean;

  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  entidad: string;
}

@Resolver(() => BalanceModel1Totals)
export class BalanceCalculationsResolver {
  constructor(private readonly service: BalanceCalculationsService) {}

  /** RF-BAL-02/03/08/09/10: fila de totales del Modelo 1 recalculada (C8-C23). */
  @Query(() => BalanceModel1Totals, { name: 'balanceModel1Totals' })
  async balanceModel1Totals(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
  ) {
    return this.service.model1Totals(year, entidad);
  }

  /** RF-BAL-04/05/06/07/11: proyección del Modelo 2 con disponibilidad técnica. */
  @Query(() => BalanceModel2Projection, { name: 'balanceModel2Projection' })
  async balanceModel2Projection(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
    @Args('plan', { type: () => BalancePlanInputGql, nullable: true }) plan?: BalancePlanInputGql,
  ) {
    return this.service.model2Projection(year, entidad, plan);
  }

  /** RF-BAL-14: validaciones cruzadas V1-V4 entre los Modelos 1 y 2. */
  @Query(() => BalanceValidationsResult, { name: 'balanceCrossValidations' })
  async balanceCrossValidations(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
    @Args('tolerancia', { type: () => Number, nullable: true, defaultValue: 0.01 }) tolerancia?: number,
  ) {
    return this.service.crossValidations(year, entidad, tolerancia);
  }

  /** RF-BAL-14: ejecuta V1-V4 y persiste el resultado en balance-validation. */
  @Mutation(() => BalanceValidationsResult, { name: 'saveBalanceValidations' })
  async saveBalanceValidations(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
    @Args('tolerancia', { type: () => Number, nullable: true, defaultValue: 0.01 }) tolerancia?: number,
  ) {
    return this.service.saveValidations(year, entidad, tolerancia);
  }

  /** RF-BAL-14: congela el balance certificado del año/entidad. */
  @Mutation(() => BalanceFreezeResult, { name: 'freezeBalance' })
  async freezeBalance(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
    @Args('motivo', { type: () => String, nullable: true }) motivo?: string,
  ) {
    return this.service.freeze(year, entidad, motivo);
  }

  /** RF-BAL-14: descongela el balance para correcciones autorizadas. */
  @Mutation(() => BalanceFreezeResult, { name: 'unfreezeBalance' })
  async unfreezeBalance(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
  ) {
    return this.service.unfreeze(year, entidad);
  }

  /** RF-BAL-14: estado de congelado del balance del año/entidad. */
  @Query(() => BalanceFreezeState, { name: 'balanceFreezeState' })
  async balanceFreezeState(
    @Args('year', { type: () => String }) year: string,
    @Args('entidad', { type: () => String, nullable: true }) entidad?: string,
  ) {
    return this.service.freezeState(year, entidad);
  }
}
