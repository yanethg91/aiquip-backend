import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { UtilizationC34Dto } from './dto/utilization-c34.dto';
import { CreateUtilizationC34Input } from './dto/create-utilization-c34.input';
import { UpdateUtilizationC34Input } from './dto/update-utilization-c34.input';
import { PaginationUtilizationC34Dto } from './dto/pagination-utilization-c34.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { UtilizationC34Service } from './utilization-c34.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { UtilizationC34DtoPaginateOutDto } from './dto/utilizationc34dto-paginate-out.dto';

@Resolver(() => UtilizationC34Dto)
@UseGuards(PermissionsGuard)
export class UtilizationC34Resolver {
  constructor(private readonly service: UtilizationC34Service) {}

  @Mutation(() => UtilizationC34Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('utilization_c34_create')
  async createUtilizationC34(
    @Args('input') input: CreateUtilizationC34Input,
  ): Promise<UtilizationC34Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('utilization_c34_list')
  async utilizationC34Records(
    @Args('args', { nullable: true }) args: PaginationUtilizationC34Dto,
  ): Promise<UtilizationC34DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationUtilizationC34Dto());
  }

  @Query(() => UtilizationC34Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('utilization_c34_list')
  async utilizationC34Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<UtilizationC34Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [UtilizationC34Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('utilization_c34_list')
  async utilizationC34ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<UtilizationC34Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => UtilizationC34Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('utilization_c34_update')
  async updateUtilizationC34(
    @Args('input') input: UpdateUtilizationC34Input,
  ): Promise<UtilizationC34Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('utilization_c34_delete')
  async deleteUtilizationC34(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
