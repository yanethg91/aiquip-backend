import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvDepreciationDto } from './dto/inv-depreciation.dto';
import { CreateInvDepreciationInput } from './dto/create-inv-depreciation.input';
import { UpdateInvDepreciationInput } from './dto/update-inv-depreciation.input';
import { PaginationInvDepreciationDto } from './dto/pagination-inv-depreciation.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvDepreciationService } from './inv-depreciation.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvDepreciationDtoPaginateOutDto } from './dto/invdepreciationdto-paginate-out.dto';

@Resolver(() => InvDepreciationDto)
@UseGuards(PermissionsGuard)
export class InvDepreciationResolver {
  constructor(private readonly service: InvDepreciationService) {}

  @Mutation(() => InvDepreciationDto)
  async createInvDepreciation(
    @Args('input') input: CreateInvDepreciationInput,
  ): Promise<InvDepreciationDto> {
    return this.service.create(input);
  }

  @Query(() => InvDepreciationDtoPaginateOutDto)
  async invDepreciationRecords(
    @Args('args', { nullable: true }) args: PaginationInvDepreciationDto,
  ): Promise<InvDepreciationDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationInvDepreciationDto());
  }

  @Query(() => InvDepreciationDto, { nullable: true })
  async invDepreciationRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvDepreciationDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvDepreciationDto])
  async invDepreciationByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<InvDepreciationDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => InvDepreciationDto)
  async updateInvDepreciation(
    @Args('input') input: UpdateInvDepreciationInput,
  ): Promise<InvDepreciationDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvDepreciation(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
