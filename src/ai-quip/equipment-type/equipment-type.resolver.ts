import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentType } from './entities/equipment-type.entity';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from '@ai-package/nest-common';
import { EquipmentTypeDto } from './dto/equipment-type.dto';
import { EquipmentTypePaginationDtoOut } from './dto/pagination-equipment-type.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => EquipmentType)
export class EquipmentTypeResolver {
  constructor(
    private readonly service: EquipmentTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentTypePaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @Permissions('equipment_type_list')
  async getEquipmentType(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EquipmentTypePaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  //@Query(() => EquipmentType, { name: 'equipmenttype' })
  //findOne(@Args('id', { type: () => Int }) id: number) {
  //  return this.equipmenttypeService.findOne(id);
  //}

  @Query(() => String, { nullable: true })
  @UseGuards(PermissionsGuard)
  @Permissions('equipment_type_code_name')
  getEquipmentTypeCodeByName(@Args('name') name: string): Promise<string> {
    return this.service.getEquipmentTypeCodeByName(name);
  }

  @Mutation(() => EquipmentTypeDto)
  @UseGuards(PermissionsGuard)
  @Permissions('equipment_type_create')
  async createEquipmentType(
    @Args('createEquipmentType')
    equipmenttypeInput: CreateEquipmentTypeInput,
  ): Promise<EquipmentTypeDto> {
    return this.mapper.map(
      await this.service.createEquipmentType(equipmenttypeInput),
      EquipmentType,
      EquipmentTypeDto,
    );
  }

  @Mutation(() => EquipmentTypeDto)
  @UseGuards(PermissionsGuard)
  @Permissions('equipment_type_update')
  async updateEquipmentType(
    @Args('updateEquipmentType')
    equipmenttypeInput: UpdateEquipmentTypeInput,
  ): Promise<EquipmentTypeDto> {
    return this.mapper.map(
      await this.service.updateEquipmentType(equipmenttypeInput),
      EquipmentType,
      EquipmentTypeDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('equipment_type_delete')
  async removeEquipmentType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
