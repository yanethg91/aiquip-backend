import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvEquipmentDto } from './dto/inv-equipment.dto';
import { CreateInvEquipmentInput } from './dto/create-inv-equipment.input';
import { UpdateInvEquipmentInput } from './dto/update-inv-equipment.input';
import { PaginationInvEquipmentDto } from './dto/pagination-inv-equipment.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvEquipmentService } from './inv-equipment.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvEquipmentDtoPaginateOutDto } from './dto/invequipmentdto-paginate-out.dto';

@Resolver(() => InvEquipmentDto)
@UseGuards(PermissionsGuard)
export class InvEquipmentResolver {
  constructor(private readonly service: InvEquipmentService) {}

  @Mutation(() => InvEquipmentDto)
  async createInvEquipment(
    @Args('input') input: CreateInvEquipmentInput,
  ): Promise<InvEquipmentDto> {
    return this.service.create(input);
  }

  @Query(() => InvEquipmentDtoPaginateOutDto)
  async invEquipmentRecords(
    @Args('args', { nullable: true }) args: PaginationInvEquipmentDto,
  ): Promise<InvEquipmentDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationInvEquipmentDto());
  }

  @Query(() => InvEquipmentDto, { nullable: true })
  async invEquipmentRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvEquipmentDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvEquipmentDto])
  async invEquipmentByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvEquipmentDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvEquipmentDto)
  async updateInvEquipment(
    @Args('input') input: UpdateInvEquipmentInput,
  ): Promise<InvEquipmentDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvEquipment(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
