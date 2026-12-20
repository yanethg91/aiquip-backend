import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { EquipmentHourlyCostProfile } from './entities/equipment-hourly-cost-profile.entity';
import { EquipmentHourlyCostProfileService } from './equipment-hourly-cost-profile.service';
import { InjectMapper } from '@automapper/nestjs';
import { Mapper } from '@automapper/core';
import { EquipmentHourlyCostProfilePaginationDtoOut } from './dto/pagination-equipment-hourly-cost-profile.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { EquipmentHourlyCostProfileDto } from './dto/equipment-hourly-cost-profile.dto';
import { CreateEquipmentHourlyCostProfileInput } from './dto/create-equipment-hourly-cost-profile.input';
import { UpdateEquipmentHourlyCostProfileInput } from './dto/update-equipment-hourly-cost-profile.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => EquipmentHourlyCostProfile)
export class EquipmentHourlyCostProfileResolver {
  constructor(
    private readonly service: EquipmentHourlyCostProfileService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentHourlyCostProfilePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_hourly_cost_profile_list')
  async getEquipmentHourlyCostProfile(
    @Args('paginateDto') pagination: PaginateDTO,
  ): Promise<EquipmentHourlyCostProfilePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => EquipmentHourlyCostProfile)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_hourly_cost_profile_one')
  async findOneEquipmentHourlyCostProfile(
    @Args('id', { type: () => String }) id: string,
  ): Promise<EquipmentHourlyCostProfile> {
    return await this.service.findOne(id);
  }

  @Mutation(() => EquipmentHourlyCostProfileDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_hourly_cost_profile_create')
  async createEquipmentHourlyCostProfile(
    @Args('createEquipmentHourlyCostProfile')
    input: CreateEquipmentHourlyCostProfileInput,
  ): Promise<EquipmentHourlyCostProfileDto> {
    return this.mapper.map(
      await this.service.createEquipmentHourlyCostProfile(input),
      EquipmentHourlyCostProfile,
      EquipmentHourlyCostProfileDto,
    );
  }

  @Mutation(() => EquipmentHourlyCostProfileDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_hourly_cost_profile_update')
  async updateEquipmentHourlyCostProfile(
    @Args('updateEquipmentHourlyCostProfile')
    input: UpdateEquipmentHourlyCostProfileInput,
  ): Promise<EquipmentHourlyCostProfileDto> {
    return this.mapper.map(
      await this.service.updateEquipmentHourlyCostProfile(input),
      EquipmentHourlyCostProfile,
      EquipmentHourlyCostProfileDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_hourly_cost_profile_delete')
  async removeEquipmentHourlyCostProfile(
    @Args('ids', { type: () => [String] }) input: string[],
  ): Promise<boolean> {
    await this.service.removeEquipmentHourlyCostProfile(input);
    return true;
  }
}
