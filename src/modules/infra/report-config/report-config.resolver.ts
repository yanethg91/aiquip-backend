import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { ReportConfig } from './report-config.entity';
import { ReportConfigService } from './report-config.service';
import { CreateReportConfigInput, UpdateReportConfigInput } from './report-config.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('ReportConfigPage')
export class ReportConfigPage {
  @Field(() => Int)
  count: number;

  @Field(() => [ReportConfig], { nullable: 'items' })
  items: ReportConfig[];
}

@Resolver(() => ReportConfig)
export class ReportConfigResolver {
  constructor(private readonly service: ReportConfigService) {}


  @Query(() => ReportConfigPage, { name: 'reportConfigs' })
  async reportConfigs(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => ReportConfig, { name: 'createReportConfig' })
  async createReportConfig(@Args('createReportConfig') input: CreateReportConfigInput) {
    return this.service.create(input);
  }

  @Mutation(() => ReportConfig, { name: 'updateReportConfig' })
  async updateReportConfig(@Args('updateReportConfig') input: UpdateReportConfigInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteReportConfig' })
  async deleteReportConfig(@Args('id', { type: () => [ID], nullable: true }) id: string[]) {
    return this.service.remove(id ?? []);
  }
}
