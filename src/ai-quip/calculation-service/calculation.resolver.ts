import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CalculationService } from './calculation.service';
import {
  HourlyRateCalculationInput,
  HourlyRateCalculationResult,
  NomencladorRef,
} from './dto/calculation.dto';

@Resolver(() => HourlyRateCalculationResult)
export class CalculationResolver {
  constructor(private readonly calculationService: CalculationService) {}

  @Mutation(() => HourlyRateCalculationResult)
  async calculateHourlyRate(
    @Args('input') input: HourlyRateCalculationInput,
  ): Promise<HourlyRateCalculationResult> {
    return await this.calculationService.calculateHourlyRate(input);
  }

  @Query(() => [NomencladorRef], {
    name: 'fuelConsumptionByEquipmentType',
    description: 'Nomenclador de consumo de combustible por tipo de equipo',
  })
  async getFuelConsumptionByEquipmentType(
    @Args('equipmentType') equipmentType: string,
    @Args('period', { nullable: true }) period?: string,
  ): Promise<NomencladorRef[]> {
    return await this.calculationService.getFuelConsumptionByEquipmentType(
      equipmentType,
      period || new Date().getFullYear().toString(),
    );
  }

  @Query(() => [NomencladorRef], {
    name: 'oilConsumptionByEquipmentType',
    description: 'Nomenclador de consumo de aceite por tipo de equipo',
  })
  async getOilConsumptionByEquipmentType(
    @Args('equipmentType') equipmentType: string,
    @Args('period', { nullable: true }) period?: string,
  ): Promise<NomencladorRef[]> {
    return await this.calculationService.getOilConsumptionByEquipmentType(
      equipmentType,
      period || new Date().getFullYear().toString(),
    );
  }

  @Query(() => [NomencladorRef], {
    name: 'greaseConsumptionByEquipmentType',
    description: 'Nomenclador de consumo de grasa por tipo de equipo',
  })
  async getGreaseConsumptionByEquipmentType(
    @Args('equipmentType') equipmentType: string,
    @Args('period', { nullable: true }) period?: string,
  ): Promise<NomencladorRef[]> {
    return await this.calculationService.getGreaseConsumptionByEquipmentType(
      equipmentType,
      period || new Date().getFullYear().toString(),
    );
  }
}
