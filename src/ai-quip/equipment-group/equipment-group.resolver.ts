import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { EquipmentGroupService } from './equipment-group.service';
import { EquipmentGroup } from './entities/equipment-group.entity';
import { CreateEquipmentGroupInput } from './dto/create-equipment-group.input';
import { UpdateEquipmentGroupInput } from './dto/update-equipment-group.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '@ai-package/nest-common';
import { EquipmentGroupDto } from './dto/equipment-group.dto';
import { EquipmentGroupPaginationDtoOut } from './dto/pagination-equipment-group.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => EquipmentGroup)
export class EquipmentGroupResolver {
  constructor(
    private readonly service: EquipmentGroupService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentGroupPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_group_list')
  async getEquipmentGroup(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EquipmentGroupPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => EquipmentGroup, { name: 'equipmentgroup' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.equipmentgroupService.findOne(id);
  //}

  @Mutation(() => EquipmentGroupDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_group_create')
  async createEquipmentGroup(
    @Args('createEquipmentGroup')
    equipmentgroupInput: CreateEquipmentGroupInput,
  ): Promise<EquipmentGroupDto> {
    return this.mapper.map(
      await this.service.createEquipmentGroup(equipmentgroupInput),
      EquipmentGroup,
      EquipmentGroupDto,
    );
  }

  @Mutation(() => EquipmentGroupDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_group_update')
  async updateEquipmentGroup(
    @Args('updateEquipmentGroup')
    equipmentgroupInput: UpdateEquipmentGroupInput,
  ): Promise<EquipmentGroupDto> {
    return this.mapper.map(
      await this.service.updateEquipmentGroup(equipmentgroupInput),
      EquipmentGroup,
      EquipmentGroupDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_group_delete')
  async removeEquipmentGroup(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
