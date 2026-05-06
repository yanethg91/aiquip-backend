import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { EquipmentStandardService } from './equipment-standard.service';
import { EquipmentStandard } from './entities/equipment-standard.entity';
import { CreateEquipmentStandardInput } from './dto/create-equipment-standard.input';
import { UpdateEquipmentStandardInput } from './dto/update-equipment-standard.input';
import { EquipmentService } from '../equipment/equipment.service';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { EquipmentStandardPaginationDtoOut } from './dto/pagination-equipment-standard.dto';
import { PaginateDTO } from '@ai-package/nest-common';
import { UomService } from '../uom/uom.service';

@Resolver(() => EquipmentStandard)
export class EquipmentStandardResolver {
  constructor(
    private readonly equipmentStandardService: EquipmentStandardService,
    private readonly equipmentService: EquipmentService,
    private readonly uomService: UomService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Mutation(() => EquipmentStandard)
  createEquipmentStandard(
    @Args('createEquipmentStandardInput')
    createEquipmentStandardInput: CreateEquipmentStandardInput,
  ) {
    return this.equipmentStandardService.create(createEquipmentStandardInput);
  }

  @Query(() => EquipmentStandardPaginationDtoOut, {
    name: 'findAllEquipmentStandardPagination',
  })
  async findAllPagination(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EquipmentStandardPaginationDtoOut> {
    return await this.equipmentStandardService.findAllPagination(pagination);
  }

  @Query(() => [EquipmentStandard], { name: 'findAllEquipmentStandards' })
  findAll() {
    return this.equipmentStandardService.findAll();
  }

  @Query(() => EquipmentStandard, { name: 'findOneEquipmentStandard' })
  findOne(@Args('id', { type: () => String }) id: string) {
    return this.equipmentStandardService.findOne(id);
  }

  @Mutation(() => EquipmentStandard)
  updateEquipmentStandard(
    @Args('updateEquipmentStandardInput')
    updateEquipmentStandardInput: UpdateEquipmentStandardInput,
  ) {
    return this.equipmentStandardService.update(
      updateEquipmentStandardInput.id,
      updateEquipmentStandardInput,
    );
  }

  @Mutation(() => EquipmentStandard)
  removeEquipmentStandard(@Args('id', { type: () => String }) id: string) {
    return this.equipmentStandardService.remove(id);
  }
}
