import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { AnalysisC38One } from './analysis-c38-one.entity';
import { AnalysisC38OneService } from './analysis-c38-one.service';
import { CreateAnalysisC38OneInput, UpdateAnalysisC38OneInput } from './analysis-c38-one.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('AnalysisC38OnePage')
export class AnalysisC38OnePage {
  @Field(() => Int)
  count: number;

  @Field(() => [AnalysisC38One], { nullable: 'items' })
  items: AnalysisC38One[];
}

@Resolver(() => AnalysisC38One)
export class AnalysisC38OneResolver {
  constructor(private readonly service: AnalysisC38OneService) {}

  @Query(() => AnalysisC38OnePage, { name: 'analysisC38_1Records' })
  async analysisC38_1Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => AnalysisC38One, { name: 'createAnalysisC38_1' })
  async createAnalysisC38_1(@Args('input') input: CreateAnalysisC38OneInput) {
    return this.service.create(input);
  }

  @Mutation(() => AnalysisC38One, { name: 'updateAnalysisC38_1' })
  async updateAnalysisC38_1(@Args('input') input: UpdateAnalysisC38OneInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteAnalysisC38_1' })
  async deleteAnalysisC38_1(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
