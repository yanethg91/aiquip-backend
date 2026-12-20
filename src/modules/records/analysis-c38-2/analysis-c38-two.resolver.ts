import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { AnalysisC38Two } from './analysis-c38-two.entity';
import { AnalysisC38TwoService } from './analysis-c38-two.service';
import { CreateAnalysisC38TwoInput, UpdateAnalysisC38TwoInput } from './analysis-c38-two.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('AnalysisC38TwoPage')
export class AnalysisC38TwoPage {
  @Field(() => Int)
  count: number;

  @Field(() => [AnalysisC38Two], { nullable: 'items' })
  items: AnalysisC38Two[];
}

@Resolver(() => AnalysisC38Two)
export class AnalysisC38TwoResolver {
  constructor(private readonly service: AnalysisC38TwoService) {}

  @Query(() => AnalysisC38TwoPage, { name: 'analysisC38_2Records' })
  async analysisC38_2Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => AnalysisC38Two, { name: 'createAnalysisC38_2' })
  async createAnalysisC38_2(@Args('input') input: CreateAnalysisC38TwoInput) {
    return this.service.create(input);
  }

  @Mutation(() => AnalysisC38Two, { name: 'updateAnalysisC38_2' })
  async updateAnalysisC38_2(@Args('input') input: UpdateAnalysisC38TwoInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteAnalysisC38_2' })
  async deleteAnalysisC38_2(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
