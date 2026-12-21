import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AnalysisC35Dto } from './dto/analysis-c35.dto';
import { CreateAnalysisC35Input } from './dto/create-analysis-c35.input';
import { UpdateAnalysisC35Input } from './dto/update-analysis-c35.input';
import { PaginationAnalysisC35Dto } from './dto/pagination-analysis-c35.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { AnalysisC35Service } from './analysis-c35.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { AnalysisC35DtoPaginateOutDto } from './dto/analysisc35dto-paginate-out.dto';

@Resolver(() => AnalysisC35Dto)
@UseGuards(PermissionsGuard)
export class AnalysisC35Resolver {
  constructor(private readonly service: AnalysisC35Service) {}

  @Mutation(() => AnalysisC35Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c35_create')
  async createAnalysisC35(
    @Args('input') input: CreateAnalysisC35Input,
  ): Promise<AnalysisC35Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c35_list')
  async analysisC35Records(
    @Args('args', { nullable: true }) args: PaginationAnalysisC35Dto,
  ): Promise<AnalysisC35DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationAnalysisC35Dto());
  }

  @Query(() => AnalysisC35Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c35_list')
  async analysisC35Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<AnalysisC35Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [AnalysisC35Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c35_list')
  async analysisC35ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<AnalysisC35Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => AnalysisC35Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c35_update')
  async updateAnalysisC35(
    @Args('input') input: UpdateAnalysisC35Input,
  ): Promise<AnalysisC35Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c35_delete')
  async deleteAnalysisC35(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
