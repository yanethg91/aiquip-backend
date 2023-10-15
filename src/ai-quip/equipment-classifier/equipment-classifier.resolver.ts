import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { EquipmentClassifierService } from './equipment-classifier.service';
import { EquipmentClassifier } from './entities/equipment-classifier.entity';
import { CreateEquipmentClassifierInput } from './dto/create-equipment-classifier.input';
import { UpdateEquipmentClassifierInput } from './dto/update-equipment-classifier.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { EquipmentClassifierDto } from './dto/equipment-classifier.dto';
import { EquipmentClassifierPaginationDtoOut } from './dto/paginate-equipment-classifier.dto';

@Resolver(() => EquipmentClassifier)
export class EquipmentClassifierResolver {
  constructor(
    private readonly service: EquipmentClassifierService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentClassifierPaginationDtoOut)
  async getEquipmentClassifier(
    @Args('paginationDto')
    pagination: PaginateDTO,
  ): Promise<EquipmentClassifierPaginationDtoOut> {
    return await this.service.findAllPagination(pagination);
  }

  @Query(() => EquipmentClassifier)
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<EquipmentClassifier> {
    return await this.service.findOne(id);
  }

  @Mutation(() => EquipmentClassifierDto)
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
  async removeEquipmentClassifier(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
