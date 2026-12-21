import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AnalysisC38_1Dto } from './dto/analysis-c38-1.dto';
import { CreateAnalysisC38_1Input } from './dto/create-analysis-c38-1.input';
import { UpdateAnalysisC38_1Input } from './dto/update-analysis-c38-1.input';
import { PaginationAnalysisC38_1Dto } from './dto/pagination-analysis-c38-1.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { AnalysisC38_1Service } from './analysis-c38-1.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { AnalysisC38_1DtoPaginateOutDto } from './dto/analysisc38_1dto-paginate-out.dto';

@Resolver(() => AnalysisC38_1Dto)
@UseGuards(PermissionsGuard)
export class AnalysisC38_1Resolver {
  constructor(private readonly service: AnalysisC38_1Service) {}

  @Mutation(() => AnalysisC38_1Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_1_create')
  async createAnalysisC38_1(
    @Args('input') input: CreateAnalysisC38_1Input,
  ): Promise<AnalysisC38_1Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_1_list')
  async analysisC38_1Records(
    @Args('args', { nullable: true }) args: PaginationAnalysisC38_1Dto,
  ): Promise<AnalysisC38_1DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationAnalysisC38_1Dto());
  }

  @Query(() => AnalysisC38_1Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_1_list')
  async analysisC38_1Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<AnalysisC38_1Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [AnalysisC38_1Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_1_list')
  async analysisC38_1ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<AnalysisC38_1Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => AnalysisC38_1Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_1_update')
  async updateAnalysisC38_1(
    @Args('input') input: UpdateAnalysisC38_1Input,
  ): Promise<AnalysisC38_1Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_1_delete')
  async deleteAnalysisC38_1(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
