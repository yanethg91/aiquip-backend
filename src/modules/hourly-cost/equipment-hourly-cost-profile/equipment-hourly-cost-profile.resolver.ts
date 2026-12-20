import { Args, Field, ID, InputType, Int, Mutation, ObjectType, PartialType, Query, Resolver } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import {
  EquipmentHourlyCostProfile,
  HourlyRateCalculationInput,
  HourlyRateCalculationResult,
  NomencladorConsumo,
  PartidaOrigen,
} from './equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfileService } from './equipment-hourly-cost-profile.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('EquipmentHourlyCostProfilePage')
export class EquipmentHourlyCostProfilePage {
  @Field(() => Int)
  count: number;

  @Field(() => [EquipmentHourlyCostProfile], { nullable: 'items' })
  items: EquipmentHourlyCostProfile[];
}

@InputType()
export class CreateEquipmentHourlyCostProfileInput {
  @Field(() => String, { nullable: true })
  code?: string;

  @Field(() => String, { nullable: true })
  name?: string;

  @Field(() => String, { nullable: true })
  equipmentType?: string;

  @Field(() => Number, { nullable: true })
  annualHours?: number;

  @Field(() => Number, { nullable: true })
  laborCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  socialChargeCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  taxCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  repairCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  fuelCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  oilCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  greaseCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  depreciationCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  capitalCostPerHour?: number;

  @Field(() => Number, { nullable: true })
  profitPerHour?: number;

  @Field(() => Number, { nullable: true })
  totalHourlyRate?: number;

  @Field(() => String, { nullable: true })
  effectiveDate?: string;

  @Field(() => Boolean, { nullable: true })
  isActive?: boolean;

  @Field(() => GraphQLJSON, { nullable: true })
  partidas?: any;
}

@InputType()
export class UpdateEquipmentHourlyCostProfileInput extends PartialType(CreateEquipmentHourlyCostProfileInput) {
  @Field(() => ID)
  id: string;
}

@Resolver(() => EquipmentHourlyCostProfile)
export class EquipmentHourlyCostProfileResolver {
  constructor(private readonly service: EquipmentHourlyCostProfileService) {}

  @Query(() => EquipmentHourlyCostProfilePage, { name: 'getEquipmentHourlyCostProfile' })
  async getEquipmentHourlyCostProfile(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => EquipmentHourlyCostProfile, { name: 'createEquipmentHourlyCostProfile' })
  async createEquipmentHourlyCostProfile(@Args('createEquipmentHourlyCostProfile') input: CreateEquipmentHourlyCostProfileInput) {
    return this.service.createProfile(input as any);
  }

  @Mutation(() => EquipmentHourlyCostProfile, { name: 'updateEquipmentHourlyCostProfile' })
  async updateEquipmentHourlyCostProfile(@Args('updateEquipmentHourlyCostProfile') input: UpdateEquipmentHourlyCostProfileInput) {
    return this.service.updateProfile(input as any);
  }

  @Mutation(() => Boolean, { name: 'removeEquipmentHourlyCostProfile' })
  async removeEquipmentHourlyCostProfile(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }

  /** Cálculo PRECONS II completo de la tarifa horaria (RF-EXP-17). */
  @Mutation(() => HourlyRateCalculationResult, { name: 'calculateHourlyRate' })
  async calculateHourlyRate(@Args('input') input: HourlyRateCalculationInput) {
    return this.service.calculateHourlyRate(input);
  }

  @Query(() => [NomencladorConsumo], { name: 'fuelConsumptionByEquipmentType', nullable: 'itemsAndList' })
  async fuelConsumptionByEquipmentType(
    @Args('equipmentType') equipmentType: string,
    @Args('period', { nullable: true }) period?: string,
  ) {
    return this.service.fuelConsumptionByEquipmentType(equipmentType, period);
  }

  @Query(() => [NomencladorConsumo], { name: 'oilConsumptionByEquipmentType', nullable: 'itemsAndList' })
  async oilConsumptionByEquipmentType(
    @Args('equipmentType') equipmentType: string,
    @Args('period', { nullable: true }) period?: string,
  ) {
    return this.service.oilConsumptionByEquipmentType(equipmentType, period);
  }

  @Query(() => [NomencladorConsumo], { name: 'greaseConsumptionByEquipmentType', nullable: 'itemsAndList' })
  async greaseConsumptionByEquipmentType(
    @Args('equipmentType') equipmentType: string,
    @Args('period', { nullable: true }) period?: string,
  ) {
    return this.service.greaseConsumptionByEquipmentType(equipmentType, period);
  }
}
