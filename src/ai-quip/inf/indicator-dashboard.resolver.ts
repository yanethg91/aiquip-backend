import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { IndicatorDashboardDto } from './dto/indicator-dashboard.dto';
import { CreateIndicatorDashboardInput } from './dto/create-indicator-dashboard.input';
import { UpdateIndicatorDashboardInput } from './dto/update-indicator-dashboard.input';
import { PaginationIndicatorDashboardDto } from './dto/pagination-indicator-dashboard.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { IndicatorDashboardService } from './indicator-dashboard.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { IndicatorDashboardDtoPaginateOutDto } from './dto/indicatordashboarddto-paginate-out.dto';

@Resolver(() => IndicatorDashboardDto)
@UseGuards(PermissionsGuard)
export class IndicatorDashboardResolver {
  constructor(private readonly service: IndicatorDashboardService) {}

  @Mutation(() => IndicatorDashboardDto)
  async createIndicatorDashboard(
    @Args('input') input: CreateIndicatorDashboardInput,
  ): Promise<IndicatorDashboardDto> {
    return this.service.create(input);
  }

  @Query(() => IndicatorDashboardDtoPaginateOutDto)
  async indicatorDashboards(
    @Args('args', { nullable: true }) args: PaginationIndicatorDashboardDto,
  ): Promise<IndicatorDashboardDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationIndicatorDashboardDto());
  }

  @Query(() => IndicatorDashboardDto, { nullable: true })
  async indicatorDashboard(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<IndicatorDashboardDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [IndicatorDashboardDto])
  async indicatorDashboardsByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<IndicatorDashboardDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => IndicatorDashboardDto)
  async updateIndicatorDashboard(
    @Args('input') input: UpdateIndicatorDashboardInput,
  ): Promise<IndicatorDashboardDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteIndicatorDashboard(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
