import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { FuelType } from './entities/fuel-type.entity';
import { FuelTypeService } from './fuel-type.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { FuelTypePaginationDtoOut } from './dto/pagination-fuel-type.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { FuelTypeDto } from './dto/fuel-type.dto';
import { CreateFuelTypeInput } from './dto/create-fuel-type.input';
import { UpdateFuelTypeInput } from './dto/update-fuel-type.input';

@Resolver(() => FuelType)
export class FuelTypeResolver {
  constructor(
    private readonly service: FuelTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => FuelTypePaginationDtoOut)
  async getFuelType(
    @Args('paginateDto')
    pagination: PaginateDTO,
  ): Promise<FuelTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => FuelType)
  async findOneFuelType(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<FuelType> {
    return await this.service.findOne(id);
  }

  @Mutation(() => FuelTypeDto)
  async createFuelType(
    @Args('createFuelType')
    fuelTypeInput: CreateFuelTypeInput,
  ): Promise<FuelTypeDto> {
    return this.mapper.map(
      await this.service.createFuelType(fuelTypeInput),
      FuelType,
      FuelTypeDto,
    );
  }

  @Mutation(() => FuelTypeDto)
  async updateFuelType(
    @Args('updateFuelType')
    fuelTypeInput: UpdateFuelTypeInput,
  ): Promise<FuelTypeDto> {
    return this.mapper.map(
      await this.service.updateFuelType(fuelTypeInput),
      FuelType,
      FuelTypeDto,
    );
  }

  @Mutation(() => Boolean)
  async removeFuelType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.removeFuelType(input);
    return true;
  }
}
