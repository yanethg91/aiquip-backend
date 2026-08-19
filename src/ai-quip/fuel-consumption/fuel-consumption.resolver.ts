import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { FuelConsumption } from './entities/fuel-consumption.entity';
import { FuelConsumptionService } from './fuel-consumption.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { FuelConsumptionPaginationDtoOut } from './dto/pagination-fuel-consumption.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { FuelConsumptionDto } from './dto/fuel-consumption.dto';
import { CreateFuelConsumptionInput } from './dto/create-fuel-consumption.input';
import { UpdateFuelConsumptionInput } from './dto/update-fuel-consumption.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => FuelConsumption)
export class FuelConsumptionResolver {
  constructor(
    private readonly service: FuelConsumptionService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => FuelConsumptionPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_list')
  async getFuelConsumption(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<FuelConsumptionPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => FuelConsumptionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_create')
  async createFuelConsumption(
    @Args('createFuelConsumption') input: CreateFuelConsumptionInput,
  ): Promise<FuelConsumptionDto> {
    return this.mapper.map(
      await this.service.createFuelConsumption(input),
      FuelConsumption,
      FuelConsumptionDto,
    );
  }

  @Mutation(() => FuelConsumptionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_update')
  async updateFuelConsumption(
    @Args('updateFuelConsumption') input: UpdateFuelConsumptionInput,
  ): Promise<FuelConsumptionDto> {
    return this.mapper.map(
      await this.service.updateFuelConsumption(input),
      FuelConsumption,
      FuelConsumptionDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_consumption_delete')
  async removeFuelConsumption(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeFuelConsumption(input);
    return true;
  }
}
