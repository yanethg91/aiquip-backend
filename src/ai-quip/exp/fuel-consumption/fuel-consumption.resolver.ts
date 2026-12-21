import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { FuelConsumptionDto } from './dto/fuel-consumption.dto';
import { CreateFuelConsumptionInput } from './dto/create-fuel-consumption.input';
import { UpdateFuelConsumptionInput } from './dto/update-fuel-consumption.input';
import { PaginationFuelConsumptionDto } from './dto/pagination-fuel-consumption.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { FuelConsumptionService } from './fuel-consumption.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { FuelConsumptionDtoPaginateOutDto } from './dto/fuelconsumptiondto-paginate-out.dto';

@Resolver(() => FuelConsumptionDto)
@UseGuards(PermissionsGuard)
export class FuelConsumptionResolver {
  constructor(private readonly service: FuelConsumptionService) {}

  @Mutation(() => FuelConsumptionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_create')
  async createFuelConsumption(
    @Args('input') input: CreateFuelConsumptionInput,
  ): Promise<FuelConsumptionDto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_list')
  async fuelConsumptionRecords(
    @Args('args', { nullable: true }) args: PaginationFuelConsumptionDto,
  ): Promise<FuelConsumptionDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationFuelConsumptionDto());
  }

  @Query(() => FuelConsumptionDto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_list')
  async fuelConsumptionRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<FuelConsumptionDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [FuelConsumptionDto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_list')
  async fuelConsumptionByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<FuelConsumptionDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => FuelConsumptionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_update')
  async updateFuelConsumption(
    @Args('input') input: UpdateFuelConsumptionInput,
  ): Promise<FuelConsumptionDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_delete')
  async deleteFuelConsumption(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
