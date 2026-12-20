import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { AnalysisC35 } from './analysis-c35.entity';
import { AnalysisC35Service } from './analysis-c35.service';
import { CreateAnalysisC35Input, UpdateAnalysisC35Input } from './analysis-c35.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('AnalysisC35Page')
export class AnalysisC35Page {
  @Field(() => Int)
  count: number;

  @Field(() => [AnalysisC35], { nullable: 'items' })
  items: AnalysisC35[];
}

@Resolver(() => AnalysisC35)
export class AnalysisC35Resolver {
  constructor(private readonly service: AnalysisC35Service) {}

  @Query(() => AnalysisC35Page, { name: 'analysisC35Records' })
  async analysisC35Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => AnalysisC35, { name: 'createAnalysisC35' })
  async createAnalysisC35(@Args('input') input: CreateAnalysisC35Input) {
    return this.service.create(input);
  }

  @Mutation(() => AnalysisC35, { name: 'updateAnalysisC35' })
  async updateAnalysisC35(@Args('input') input: UpdateAnalysisC35Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteAnalysisC35' })
  async deleteAnalysisC35(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
