import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { Fuel } from './entities/fuel.entity';
import { FuelService } from './fuel.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { FuelPaginationDtoOut } from './dto/pagination-fuel.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { FuelDto } from './dto/fuel.dto';
import { CreateFuelInput } from './dto/create-fuel.input';
import { UpdateFuelInput } from './dto/update-fuel.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Fuel)
export class FuelResolver {
  constructor(
    private readonly service: FuelService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => FuelPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_list')
  async getFuel(
    @Args('paginateDto')
    pagination: PaginateDTO,
  ): Promise<FuelPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => Fuel)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_one')
  async findOneFuel(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Fuel> {
    return await this.service.findOne(id);
  }

  @Mutation(() => FuelDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_create')
  async createFuel(
    @Args('createFuel')
    fuelInput: CreateFuelInput,
  ): Promise<FuelDto> {
    return this.mapper.map(
      await this.service.createFuel(fuelInput),
      Fuel,
      FuelDto,
    );
  }

  @Mutation(() => FuelDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_update')
  async updateFuel(
    @Args('updateFuel')
    fuelInput: UpdateFuelInput,
  ): Promise<FuelDto> {
    return this.mapper.map(
      await this.service.updateFuel(fuelInput),
      Fuel,
      FuelDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('fuel_delete')
  async removeFuel(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.removeFuel(input);
    return true;
  }
}
