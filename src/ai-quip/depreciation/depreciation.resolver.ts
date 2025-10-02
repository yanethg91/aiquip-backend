/* eslint-disable @typescript-eslint/explicit-function-return-type */
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DepreciationService } from './depreciation.service';
import { Depreciation } from './entities/depreciation.entity';
import { CreateDepreciationInput } from './dto/create-depreciation.input';
import {
  AllowedOperation,
  ISelect,
  PaginateDTO,
} from '@ai-package/nest-common';
import { DepreciationPaginationDtoOut } from './dto/pagination-equipment.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { EquipmentService } from '../equipment/equipment.service';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { UpdateDepreciationInput } from './dto/update-depreciation.input';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { Permissions } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Depreciation)
export class DepreciationResolver {
  constructor(
    private readonly service: DepreciationService,
    private readonly equipmentService: EquipmentService,
    private readonly legalPersonService: LegalPersonService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => DepreciationPaginationDtoOut, { name: 'getDepreciation' })
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_list')
  async getDepreciation(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<DepreciationPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => DepreciationPaginationDtoOut, {
    name: 'getDepreciationByLegalPersonIds',
  })
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_list')
  async getDepreciationByLegalPersonIds(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
    @Args('includeChildrens') includeChildrens?: boolean,
  ) {
    let legalPersons: LegalPerson[] = [];
    const legalPersonFullIds: string[] = [];
    if (legalPersonIds && legalPersonIds.length > 0) {
      if (includeChildrens == true) {
        legalPersons = legalPersons.concat(
          await this.legalPersonService.findLegalPersonFullChildrens(
            legalPersonIds,
          ),
        );
      } else {
        for (let i = 0; i < legalPersonIds.length; i++) {
          legalPersons = legalPersons.concat(
            await this.legalPersonService.findLegalPersonForSync(
              legalPersonIds[i],
            ),
          );
        }
      }
      for (const legalPerson of legalPersons) {
        legalPersonFullIds.push(legalPerson.id);
      }
    }
    const equipments: string[] =
      await this.equipmentService.findAllEquipmentIdsByLegalPersonIds(
        legalPersonFullIds,
      );

    if (!pagination.searchFields) {
      pagination.searchFields = [];
    }
    pagination.searchFields.push({
      field: 'depreciation.equipmentId',
      operation: AllowedOperation.IN,
      values: equipments,
    });

    const select: ISelect[] = [
      { key: 'depreciation.equipment', alias: 'equipment' },
      { key: 'equipment.classifier', alias: 'classifier' },
      { key: 'classifier.brand', alias: 'brand' },
      { key: 'classifier.model', alias: 'model' },
      { key: 'classifier.equipmentType', alias: 'equipmentType' },
    ];
    pagination.select = select;

    return this.service.findAllPagination(pagination);
  }

  @Query(() => Depreciation, { name: 'findOne' })
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_list')
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Depreciation> {
    return await this.service.findOne(id);
  }

  @Query(() => Depreciation)
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_list')
  // eslint-disable-next-line @typescript-eslint/explicit-function-return-type
  async findOneByEquipmentId(
    @Args('equipmentId', { type: () => String }) equipmentId: string,
  ) {
    return await this.service.findByEquipmentId(equipmentId);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_create')
  async createDepreciation(
    @Args('createDepreciation')
    createDepreciation: CreateDepreciationInput,
  ): Promise<boolean> {
    return await this.service.createDepreciation(createDepreciation);
  }

  @Mutation(() => Boolean, { name: 'updateDepreciation' })
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_update')
  async updateDepreciation(
    @Args('updateDepreciation')
    updateDepreciation: UpdateDepreciationInput,
  ): Promise<boolean> {
    return await this.service.updateDepreciation(updateDepreciation);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @Permissions('depreciation_delete')
  async removeDepreciation(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
