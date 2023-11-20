import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { EquipmentService } from './equipment.service';
import { Equipment } from './entities/equipment.entity';
import { CreateEquipmentInput } from './dto/create-equipment.input';
import { UpdateEquipmentInput } from './dto/update-equipment.input';
import { PaginateDTO } from '@ai-package/nest-common';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { EquipmentDto } from './dto/equipment.dto';
import { EquipmentPaginationDtoOut } from './dto/pagination-equipment.dto';

@Resolver(() => Equipment)
export class EquipmentResolver {
  constructor(
    private readonly service: EquipmentService,
    @InjectMapper() private readonly mapper: Mapper,
  ) {}

  @Query(() => EquipmentPaginationDtoOut)
  async getEquipment(
    @Args('paginationDto')
    pagination: PaginateDTO,
    // TODO(SECURITY): Este es el usuario inyectado por la seguridad
    // @UserDecorator() user: User
  ): Promise<EquipmentPaginationDtoOut> {
    return await this.service.findAllPagination(
      pagination,
      // user
    );
  }

  @Query(() => Equipment)
  async findOne(
    @Args('id', { type: () => String })
    id: string,
  ): Promise<Equipment> {
    return await this.service.findOne(id);
  }

  @Mutation(() => EquipmentDto)
  async createEquipment(
    @Args('createEquipment')
    equipmentInput: CreateEquipmentInput,
  ): Promise<EquipmentDto> {
    return this.mapper.map(
      await this.service.createEquipment(equipmentInput),
      Equipment,
      EquipmentDto,
    );
  }

  @Mutation(() => EquipmentDto)
  async updateEquipment(
    @Args('updateEquipment')
    equipmentInput: UpdateEquipmentInput,
  ): Promise<EquipmentDto> {
    return this.mapper.map(
      await this.service.updateEquipment(equipmentInput),
      Equipment,
      EquipmentDto,
    );
  }

  @Mutation(() => Boolean)
  async removeEquipment(
    @Args('ids', { type: () => [String] })
    input: string[],
  ): Promise<boolean> {
    await this.service.remove(input);
    return true;
  }
}
