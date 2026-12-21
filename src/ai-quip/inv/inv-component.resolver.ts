import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvComponentDto } from './dto/inv-component.dto';
import { CreateInvComponentInput } from './dto/create-inv-component.input';
import { UpdateInvComponentInput } from './dto/update-inv-component.input';
import { PaginationInvComponentDto } from './dto/pagination-inv-component.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvComponentService } from './inv-component.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvComponentDtoPaginateOutDto } from './dto/invcomponentdto-paginate-out.dto';

@Resolver(() => InvComponentDto)
@UseGuards(PermissionsGuard)
export class InvComponentResolver {
  constructor(private readonly service: InvComponentService) {}

  @Mutation(() => InvComponentDto)
  async createInvComponent(
    @Args('input') input: CreateInvComponentInput,
  ): Promise<InvComponentDto> {
    return this.service.create(input);
  }

  @Query(() => InvComponentDtoPaginateOutDto)
  async invComponentRecords(
    @Args('args', { nullable: true }) args: PaginationInvComponentDto,
  ): Promise<InvComponentDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationInvComponentDto());
  }

  @Query(() => InvComponentDto, { nullable: true })
  async invComponentRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvComponentDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvComponentDto])
  async invComponentByEntity(
    @Args('entityCode') entityCode: string,
  ): Promise<InvComponentDto[]> {
    return this.service.findByEntity(entityCode);
  }

  @Mutation(() => InvComponentDto)
  async updateInvComponent(
    @Args('input') input: UpdateInvComponentInput,
  ): Promise<InvComponentDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvComponent(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
