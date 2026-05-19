import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { EquipmentStandardService } from './equipment-standard.service';
import { EquipmentStandard } from './entities/equipment-standard.entity';
import { CreateEquipmentStandardInput } from './dto/create-equipment-standard.input';
import { UpdateEquipmentStandardInput } from './dto/update-equipment-standard.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { EquipmentStandardPaginationDtoOut } from './dto/pagination-equipment-standard.dto';
import { PaginateDTO } from '@ai-package/nest-common';

@Resolver(() => EquipmentStandard)
export class EquipmentStandardResolver {
  constructor(
    private readonly equipmentStandardService: EquipmentStandardService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Mutation(() => Boolean)
  async createEquipmentStandard(
    @Args('createEquipmentStandardInput')
    createEquipmentStandardInput: CreateEquipmentStandardInput,
  ) {
    return await this.equipmentStandardService.create(
      createEquipmentStandardInput,
    );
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

  @Query(() => [EquipmentStandard], { name: 'findEquipmentStandardByIds' })
  findEquipmentStandardByIds(
    @Args('ids', { type: () => [String] }) ids: string[],
  ) {
    return this.equipmentStandardService.findEquipmentStandardByIds(ids);
  }

  // Query para verificar si existe una norma por código
  @Query(() => Boolean, { name: 'existsEquipmentStandardByCode' })
  async existsEquipmentStandardByCode(
    @Args('code') code: string,
    @Args('excludedId', { nullable: true }) excludedId?: string,
  ): Promise<boolean> {
    console.log(
      '📡 Backend - Verificando código:',
      code,
      'excluyendo ID:',
      excludedId,
    );
    const result = await this.equipmentStandardService.existingCode(
      code,
      excludedId,
    );
    console.log('📡 Backend - Resultado:', result);
    return result;
  }

  @Query(() => EquipmentStandard, { name: 'findOneByOperationDescription' })
  async findOneByOperationDescription(
    @Args('operationDescription', { type: () => String })
    operationDescription: string,
  ): Promise<EquipmentStandard> {
    return await this.equipmentStandardService.findOneByOperationDescription(
      operationDescription,
    );
  }

  @Mutation(() => Boolean)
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
  async removeEquipmentStandard(
    @Args('ids', { type: () => [String] }) ids: string[],
  ) {
    return await this.equipmentStandardService.remove(ids);
  }
}
