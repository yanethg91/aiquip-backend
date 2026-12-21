import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { ReportConfigDto } from './dto/report-config.dto';
import { CreateReportConfigInput } from './dto/create-report-config.input';
import { UpdateReportConfigInput } from './dto/update-report-config.input';
import { PaginationReportConfigDto } from './dto/pagination-report-config.dto';
import { PaginateOutDto } from '../config/pagination/dto/paginate-out.dto';
import { ReportConfigService } from './report-config.service';
import { PermissionsGuard } from '../../config/security/guards/permissions.guard';
import { ReportConfigDtoPaginateOutDto } from './dto/reportconfigdto-paginate-out.dto';

@Resolver(() => ReportConfigDto)
@UseGuards(PermissionsGuard)
export class ReportConfigResolver {
  constructor(private readonly service: ReportConfigService) {}

  @Mutation(() => ReportConfigDto)
  async createReportConfig(
    @Args('input') input: CreateReportConfigInput,
  ): Promise<ReportConfigDto> {
    return this.service.create(input);
  }

  @Query(() => ReportConfigDtoPaginateOutDto)
  async reportConfigs(
    @Args('args', { nullable: true }) args: PaginationReportConfigDto,
  ): Promise<ReportConfigDtoPaginateOutDto> {
    return this.service.findAll(args || new PaginationReportConfigDto());
  }

  @Query(() => ReportConfigDto, { nullable: true })
  async reportConfig(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<ReportConfigDto | null> {
    return this.service.findById(id);
  }

  @Query(() => [ReportConfigDto])
  async reportConfigsByEntityAndYear(
    @Args('entityCode') entityCode: string,
    @Args('year') year: string,
  ): Promise<ReportConfigDto[]> {
    return this.service.findByEntityAndYear(entityCode, year);
  }

  @Mutation(() => ReportConfigDto)
  async updateReportConfig(
    @Args('input') input: UpdateReportConfigInput,
  ): Promise<ReportConfigDto> {
    return this.service.update(input);
  }

  @Mutation(() => Boolean)
  async deleteReportConfig(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<boolean> {
    return this.service.delete(id);
  }
}
