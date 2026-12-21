import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { HistoricalSeriesDto } from './dto/historical-series.dto';
import { CreateHistoricalSeriesInput } from './dto/create-historical-series.input';
import { UpdateHistoricalSeriesInput } from './dto/update-historical-series.input';
import { PaginationHistoricalSeriesDto } from './dto/pagination-historical-series.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { HistoricalSeriesService } from './historical-series.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { HistoricalSeriesDtoPaginateOutDto } from './dto/historicalseriesdto-paginate-out.dto';

@Resolver(() => HistoricalSeriesDto)
@UseGuards(PermissionsGuard)
export class HistoricalSeriesResolver {
  constructor(private readonly service: HistoricalSeriesService) {}

  @Mutation(() => HistoricalSeriesDto)
  async createHistoricalSeries(
    @Args('input') input: CreateHistoricalSeriesInput,
  ): Promise<HistoricalSeriesDto> {
    return this.service.create(input);
  }

  @Query(() => HistoricalSeriesDtoPaginateOutDto)
  async historicalSeries(
    @Args('args', { nullable: true }) args: PaginationHistoricalSeriesDto,
  ): Promise<HistoricalSeriesDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationHistoricalSeriesDto());
  }

  @Query(() => HistoricalSeriesDto, { nullable: true })
  async historicalSerie(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<HistoricalSeriesDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [HistoricalSeriesDto])
  async historicalSeriesByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<HistoricalSeriesDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => HistoricalSeriesDto)
  async updateHistoricalSeries(
    @Args('input') input: UpdateHistoricalSeriesInput,
  ): Promise<HistoricalSeriesDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteHistoricalSeries(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
