import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AnalysisC37Dto } from './dto/analysis-c37.dto';
import { CreateAnalysisC37Input } from './dto/create-analysis-c37.input';
import { UpdateAnalysisC37Input } from './dto/update-analysis-c37.input';
import { PaginationAnalysisC37Dto } from './dto/pagination-analysis-c37.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { AnalysisC37Service } from './analysis-c37.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { AnalysisC37DtoPaginateOutDto } from './dto/analysisc37dto-paginate-out.dto';

@Resolver(() => AnalysisC37Dto)
@UseGuards(PermissionsGuard)
export class AnalysisC37Resolver {
  constructor(private readonly service: AnalysisC37Service) {}

  @Mutation(() => AnalysisC37Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c37_create')
  async createAnalysisC37(
    @Args('input') input: CreateAnalysisC37Input,
  ): Promise<AnalysisC37Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c37_list')
  async analysisC37Records(
    @Args('args', { nullable: true }) args: PaginationAnalysisC37Dto,
  ): Promise<AnalysisC37DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationAnalysisC37Dto());
  }

  @Query(() => AnalysisC37Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c37_list')
  async analysisC37Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<AnalysisC37Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [AnalysisC37Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c37_list')
  async analysisC37ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<AnalysisC37Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => AnalysisC37Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c37_update')
  async updateAnalysisC37(
    @Args('input') input: UpdateAnalysisC37Input,
  ): Promise<AnalysisC37Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c37_delete')
  async deleteAnalysisC37(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
