import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { InvWeeklyParalysisDto } from './dto/inv-weekly-paralysis.dto';
import { CreateInvWeeklyParalysisInput } from './dto/create-inv-weekly-paralysis.input';
import { UpdateInvWeeklyParalysisInput } from './dto/update-inv-weekly-paralysis.input';
import { PaginationInvWeeklyParalysisDto } from './dto/pagination-inv-weekly-paralysis.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { InvWeeklyParalysisService } from './inv-weekly-paralysis.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { InvWeeklyParalysisDtoPaginateOutDto } from './dto/invweeklyparalysisdto-paginate-out.dto';

@Resolver(() => InvWeeklyParalysisDto)
@UseGuards(PermissionsGuard)
export class InvWeeklyParalysisResolver {
  constructor(private readonly service: InvWeeklyParalysisService) {}

  @Mutation(() => InvWeeklyParalysisDto)
  async createInvWeeklyParalysis(
    @Args('input') input: CreateInvWeeklyParalysisInput,
  ): Promise<InvWeeklyParalysisDto> {
    return this.service.create(input);
  }

  @Query(() => InvWeeklyParalysisDtoPaginateOutDto)
  async invWeeklyParalysisRecords(
    @Args('args', { nullable: true }) args: PaginationInvWeeklyParalysisDto,
  ): Promise<InvWeeklyParalysisDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationInvWeeklyParalysisDto());
  }

  @Query(() => InvWeeklyParalysisDto, { nullable: true })
  async invWeeklyParalysisRecord(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<InvWeeklyParalysisDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [InvWeeklyParalysisDto])
  async invWeeklyParalysisByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<InvWeeklyParalysisDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => InvWeeklyParalysisDto)
  async updateInvWeeklyParalysis(
    @Args('input') input: UpdateInvWeeklyParalysisInput,
  ): Promise<InvWeeklyParalysisDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteInvWeeklyParalysis(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
