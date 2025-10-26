import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { EquipmentClassifier } from './entities/equipment-classifier.entity';
import { CreateEquipmentClassifierInput } from './dto/create-equipment-classifier.input';
import { UpdateEquipmentClassifierInput } from './dto/update-equipment-classifier.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { EquipmentClassifierDto } from './dto/equipment-classifier.dto';
import { EquipmentClassifierPaginationDtoOut } from './dto/paginate-equipment-classifier.dto';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../config/security/decorators/permissions.decorator';
import { UseGuards } from '@nestjs/common';

@Resolver(() => EquipmentClassifier)
export class EquipmentClassifierResolver {
  constructor(
    private readonly service: EquipmentClassifierService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentClassifierPaginationDtoOut)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_classifier_list')
  async getEquipmentClassifier(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EquipmentClassifierPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => EquipmentClassifier)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_classifier_one')
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<EquipmentClassifier> {
    return await this.service.findOne(id);
  }

  @Mutation(() => EquipmentClassifierDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_classifier_create')
  async createEquipmentClassifier(
    @Args('createEquipmentClassifier')
    classifierInput: CreateEquipmentClassifierInput,
  ): Promise<EquipmentClassifierDto> {
    return this.mapper.map(
      await this.service.createEquipmentClassifier(classifierInput),
      EquipmentClassifier,
      EquipmentClassifierDto,
    );
  }

  @Mutation(() => EquipmentClassifierDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_classifier_update')
  async updateEquipmentClassifier(
    @Args('updateEquipmentClassifier')
    classifierInput: UpdateEquipmentClassifierInput,
  ): Promise<EquipmentClassifierDto> {
    return this.mapper.map(
      await this.service.updateEquipmentClassifier(classifierInput),
      EquipmentClassifier,
      EquipmentClassifierDto,
    );
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('equipment_classifier_delete')
  async removeEquipmentClassifier(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
