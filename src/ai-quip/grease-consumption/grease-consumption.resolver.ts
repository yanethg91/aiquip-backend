import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { GreaseConsumption } from './entities/grease-consumption.entity';
import { GreaseConsumptionService } from './grease-consumption.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { GreaseConsumptionPaginationDtoOut } from './dto/pagination-grease-consumption.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { GreaseConsumptionDto } from './dto/grease-consumption.dto';
import { CreateGreaseConsumptionInput } from './dto/create-grease-consumption.input';
import { UpdateGreaseConsumptionInput } from './dto/update-grease-consumption.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => GreaseConsumption)
export class GreaseConsumptionResolver {
  constructor(
    private readonly service: GreaseConsumptionService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => GreaseConsumptionPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_consumption_list')
  async getGreaseConsumption(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<GreaseConsumptionPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Mutation(() => GreaseConsumptionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_consumption_create')
  async createGreaseConsumption(
    @Args('createGreaseConsumption') input: CreateGreaseConsumptionInput,
  ): Promise<GreaseConsumptionDto> {
    return this.mapper.map(
      await this.service.createGreaseConsumption(input),
      GreaseConsumption,
      GreaseConsumptionDto,
    );
  }

  @Mutation(() => GreaseConsumptionDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_consumption_update')
  async updateGreaseConsumption(
    @Args('updateGreaseConsumption') input: UpdateGreaseConsumptionInput,
  ): Promise<GreaseConsumptionDto> {
    return this.mapper.map(
      await this.service.updateGreaseConsumption(input),
      GreaseConsumption,
      GreaseConsumptionDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('grease_consumption_delete')
  async removeGreaseConsumption(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeGreaseConsumption(input);
    return true;
  }
}
