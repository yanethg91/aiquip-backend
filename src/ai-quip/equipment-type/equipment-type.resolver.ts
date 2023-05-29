import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { EquipmentTypeService } from './equipment-type.service';
import { EquipmentType } from './entities/equipment-type.entity';
import { CreateEquipmentTypeInput } from './dto/create-equipment-type.input';
import { UpdateEquipmentTypeInput } from './dto/update-equipment-type.input';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { PaginateDTO } from 'src/config/pagination/dto/paginate.dto';
import { EquipmentTypeDto } from './dto/equipment-type.dto';
import { EquipmentTypePaginationDtoOut } from './dto/pagination-equipment-type.dto';

@Resolver(() => EquipmentType)
export class EquipmentTypeResolver {
  constructor(
    private readonly service: EquipmentTypeService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentTypePaginationDtoOut)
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

  @Mutation(() => EquipmentTypeDto)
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
  async removeEquipmentType(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
