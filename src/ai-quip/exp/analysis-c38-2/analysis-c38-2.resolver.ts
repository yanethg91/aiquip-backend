import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { AnalysisC38_2Dto } from './dto/analysis-c38-2.dto';
import { CreateAnalysisC38_2Input } from './dto/create-analysis-c38-2.input';
import { UpdateAnalysisC38_2Input } from './dto/update-analysis-c38-2.input';
import { PaginationAnalysisC38_2Dto } from './dto/pagination-analysis-c38-2.dto';
import { PaginateOutDto } from '../../config/pagination/dto/paginate-out.dto';
import { AnalysisC38_2Service } from './analysis-c38-2.service';
import { PermissionsGuard } from '../../../config/security/guards/permissions.guard';
import { PERMISSIONS } from '../../../config/security/decorators/permissions.decorator';
import { AnalysisC38_2DtoPaginateOutDto } from './dto/analysisc38_2dto-paginate-out.dto';

@Resolver(() => AnalysisC38_2Dto)
@UseGuards(PermissionsGuard)
export class AnalysisC38_2Resolver {
  constructor(private readonly service: AnalysisC38_2Service) {}

  @Mutation(() => AnalysisC38_2Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_2_create')
  async createAnalysisC38_2(
    @Args('input') input: CreateAnalysisC38_2Input,
  ): Promise<AnalysisC38_2Dto> {
    return this.service.create(input);
  }

  @Query(() => PaginateOutDto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_2_list')
  async analysisC38_2Records(
    @Args('args', { nullable: true }) args: PaginationAnalysisC38_2Dto,
  ): Promise<AnalysisC38_2DtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationAnalysisC38_2Dto());
  }

  @Query(() => AnalysisC38_2Dto, { nullable: true })
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_2_list')
  async analysisC38_2Record(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<AnalysisC38_2Dto | null> {
    return this.service.findById(id);
  }

  @Query(() => [AnalysisC38_2Dto])
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_2_list')
  async analysisC38_2ByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<AnalysisC38_2Dto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => AnalysisC38_2Dto)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_2_update')
  async updateAnalysisC38_2(
    @Args('input') input: UpdateAnalysisC38_2Input,
  ): Promise<AnalysisC38_2Dto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  @UseGuards(PermissionsGuard)
  @PERMISSIONS('analysis_c38_2_delete')
  async deleteAnalysisC38_2(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
