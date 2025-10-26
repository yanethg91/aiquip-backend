/* eslint-disable @typescript-eslint/explicit-function-return-type */
import {
  AllowedOperation,
  ISelect,
  PaginateDTO,
} from '@ai-package/nest-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CreateEquipmentBatteryInput } from '../equipment-content/equipment-battery/dto/create-equipment-battery.input';
import { CreateEquipmentEngineInput } from '../equipment-content/equipment-engine/dto/create-equipment-engine.input';
import { CreateEquipmentWheelInput } from '../equipment-content/equipment-wheel/dto/create-equipment-wheel.input';
import { CreateEquipmentInput } from './dto/create-equipment.input';
import { EquipmentDto } from './dto/equipment.dto';
import { EquipmentPaginationDtoOut } from './dto/pagination-equipment.dto';
import { UpdateEquipmentInput } from './dto/update-equipment.input';
import { Equipment } from './entities/equipment.entity';
import { EquipmentService } from './equipment.service';
import { LegalPersonService } from '../legal-person/legal-person.service';
import { LegalPerson } from '../legal-person/entities/legal-person.entity';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => Equipment)
export class EquipmentResolver {
  constructor(
    private readonly service: EquipmentService,
    private readonly legalPersonService: LegalPersonService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async getEquipment(
    @Args('paginationDto')
    pagination: PaginateDTO,
    @Args('legalPersonId', { type: () => String, nullable: true })
    legalPersonId?: string,
    // TODO(SECURITY): Este es el usuario inyectado por la seguridad
    // @UserDecorator() user: User
  ): Promise<EquipmentPaginationDtoOut> {
    return await this.service.findAllPagination(
      pagination,
      legalPersonId,
      // user
    );
  }

  @Query(() => EquipmentPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_one')
  async getOneEquipment(
    @Args('paginationDto')
    pagination: PaginateDTO,
    @Args('legalPersonId', { type: () => String, nullable: true })
    legalPersonId?: string,
    // TODO(SECURITY): Este es el usuario inyectado por la seguridad
    // @UserDecorator() user: User
  ): Promise<EquipmentPaginationDtoOut> {
    return await this.service.findOnePagination(
      pagination,
      legalPersonId, //user
    );
  }

  @Query(() => EquipmentPaginationDtoOut, {
    name: 'findAllEquipmentsByLegalPerson',
  })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async getEquipmentsByLegalPersons(
    @Args('paginationDto') pagination: PaginateDTO,
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
    @Args('includeChilds') includeChilds?: boolean,
  ): Promise<EquipmentPaginationDtoOut> {
    if (legalPersonIds && legalPersonIds.length > 0) {
      if (!pagination.searchFields) {
        pagination.searchFields = [];
      }

      if (includeChilds == true) {
        let legalPersons: LegalPerson[] = [];
        legalPersons = legalPersons.concat(
          await this.legalPersonService.findLegalPersonFullChildrens(
            legalPersonIds,
          ),
        );
        const legalPersonChildIds: string[] = [];
        for (const legalPerson of legalPersons) {
          legalPersonChildIds.push(legalPerson.id);
        }
        pagination.searchFields.push({
          field: 'equipment.legalPerson.id',
          operation: AllowedOperation.IN,
          values: legalPersonChildIds,
        });
      } else {
        pagination.searchFields.push({
          field: 'equipment.legalPerson.id',
          operation: AllowedOperation.IN,
          values: legalPersonIds,
        });
      }
    }
    const select: ISelect[] = [
      { key: 'equipment.classifier', alias: 'classifier' },
      { key: 'equipment.legalPerson', alias: 'legalPerson' },
      { key: 'equipment.equipmentEngine', alias: 'equipmentEngine' },
      { key: 'equipmentEngine.engineType', alias: 'engineType' },
      { key: 'equipment.technicalState', alias: 'technicalState' },
      { key: 'classifier.brand', alias: 'brand' },
      { key: 'classifier.model', alias: 'model' },
      { key: 'classifier.equipmentType', alias: 'equipmentType' },
      { key: 'classifier.machineryType', alias: 'machineryType' },
      { key: 'equipment.currentSituation', alias: 'currentSituation' },
      { key: 'legalPerson.municipality', alias: 'municipality' },
      { key: 'equipment.province', alias: 'province' },
      { key: 'legalPerson.structure', alias: 'structure' },
      { key: 'classifier.country', alias: 'country' },
      { key: 'equipment.equipmentBattery', alias: 'equipmentBattery' },
      { key: 'equipment.equipmentWheel', alias: 'equipmentWheel' },
      { key: 'equipment.depreciation', alias: 'depreciation' },
    ];
    pagination.select = select;
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => [Equipment])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async getEquipmentsEmptyEngineSerialNumber(
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
    @Args('includeChildrens') includeChildrens?: boolean,
  ): Promise<Equipment[]> {
    let equipments: Equipment[] = [];
    if (includeChildrens == true) {
      let legalPersons: LegalPerson[] = [];
      legalPersons = legalPersons.concat(
        await this.legalPersonService.findLegalPersonFullChildrens(
          legalPersonIds,
        ),
      );
      const legalPersonChildIds: string[] = [];
      for (const legalPerson of legalPersons) {
        legalPersonChildIds.push(legalPerson.id);
      }
      equipments = await this.service.findAllWithEmptyEngineSerialNumber(
        {
          equipmentEngine: {
            serialNumber: null,
          },
        },
        legalPersonChildIds,
      );
    } else {
      equipments = await this.service.findAllWithEmptyEngineSerialNumber(
        {
          equipmentEngine: {
            serialNumber: null,
          },
        },
        legalPersonIds,
      );
    }

    return equipments;
  }

  //Report406
  @Query(() => [Equipment])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async getEquipmentsByEquipmentType(
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
  ): Promise<Equipment[]> {
    const equipments: Equipment[] = await this.service.findAllByEquipmentType(
      legalPersonIds,
    );
    return equipments;
  }

  //Report-Equipments WithRepeated Inventary Number
  @Query(() => [Equipment])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async getEquipmentsWithRepeatedInventoryNumber(
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
  ): Promise<Equipment[]> {
    const equipments: Equipment[] =
      await this.service.findAllEquipmentsWithRepeatedInventoryNumber(
        legalPersonIds,
      );
    return equipments;
  }

  //Report415
  @Query(() => [Equipment])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async getEquipmentsReport415(
    @Args('legalPersonIds', { type: () => [String] }) legalPersonIds?: string[],
  ): Promise<Equipment[]> {
    const equipments: Equipment[] =
      await this.service.findAllEquipmentsReport415(legalPersonIds);
    return equipments;
  }

  @Query(() => Equipment)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Equipment> {
    return await this.service.findOne(id);
  }

  @Query(() => Equipment, { name: 'findEquipmentById' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async findOneById(@Args('id', { type: () => String }) id: string) {
    const equipment = await this.service.findOneById(id);
    console.log(equipment);
    return await this.service.findOneById(id);
  }

  @Query(() => Equipment, { name: 'findEquipmentByIdWithRelationships' })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_list')
  async findOneByIdWithRelationships(
    @Args('id', { type: () => String }) id: string,
  ) {
    return await this.service.findOne(id);
  }

  @Mutation(() => EquipmentDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_create')
  async createEquipment(
    @Args('createEquipment')
    equipmentInput: CreateEquipmentInput,
    @Args('equipmentWheel', {
      type: () => [CreateEquipmentWheelInput],
    })
    equipmentWheel: CreateEquipmentWheelInput[],
    @Args('equipmentBattery', {
      type: () => [CreateEquipmentBatteryInput],
    })
    equipmentBattery: CreateEquipmentBatteryInput[],
    @Args('equipmentEngine', {
      type: () => [CreateEquipmentEngineInput],
    })
    equipmentEngine: CreateEquipmentEngineInput[],
  ): Promise<EquipmentDto> {
    return this.mapper.map(
      await this.service.createEquipment(
        equipmentInput,
        equipmentWheel,
        equipmentBattery,
        equipmentEngine,
      ),
      Equipment,
      EquipmentDto,
    );
  }

  @Mutation(() => EquipmentDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_update')
  async updateEquipment(
    @Args('updateEquipment')
    equipmentInput: UpdateEquipmentInput,
    @Args('equipmentWheel', {
      type: () => [CreateEquipmentWheelInput],
    })
    equipmentWheel: CreateEquipmentWheelInput[],
    @Args('equipmentBattery', {
      type: () => [CreateEquipmentBatteryInput],
    })
    equipmentBattery: CreateEquipmentBatteryInput[],
    @Args('equipmentEngine', {
      type: () => [CreateEquipmentEngineInput],
    })
    equipmentEngine: CreateEquipmentEngineInput[],
  ): Promise<EquipmentDto> {
    return this.mapper.map(
      await this.service.updateEquipment(
        equipmentInput,
        equipmentWheel,
        equipmentBattery,
        equipmentEngine,
      ),
      Equipment,
      EquipmentDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_delete')
  async removeEquipment(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
