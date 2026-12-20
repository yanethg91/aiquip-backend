import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { AnalysisC37 } from './analysis-c37.entity';
import { AnalysisC37Service } from './analysis-c37.service';
import { CreateAnalysisC37Input, UpdateAnalysisC37Input } from './analysis-c37.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('AnalysisC37Page')
export class AnalysisC37Page {
  @Field(() => Int)
  count: number;

  @Field(() => [AnalysisC37], { nullable: 'items' })
  items: AnalysisC37[];
}

@Resolver(() => AnalysisC37)
export class AnalysisC37Resolver {
  constructor(private readonly service: AnalysisC37Service) {}

  @Query(() => AnalysisC37Page, { name: 'analysisC37Records' })
  async analysisC37Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => AnalysisC37, { name: 'createAnalysisC37' })
  async createAnalysisC37(@Args('input') input: CreateAnalysisC37Input) {
    return this.service.create(input);
  }

  @Mutation(() => AnalysisC37, { name: 'updateAnalysisC37' })
  async updateAnalysisC37(@Args('input') input: UpdateAnalysisC37Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteAnalysisC37' })
  async deleteAnalysisC37(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
