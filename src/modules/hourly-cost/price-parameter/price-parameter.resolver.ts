import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { PriceParameter } from './price-parameter.entity';
import { PriceParameterService } from './price-parameter.service';
import { CreatePriceParameterInput, UpdatePriceParameterInput } from './price-parameter.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('PriceParameterPage')
export class PriceParameterPage {
  @Field(() => Int)
  count: number;

  @Field(() => [PriceParameter], { nullable: 'items' })
  items: PriceParameter[];
}

@Resolver(() => PriceParameter)
export class PriceParameterResolver {
  constructor(private readonly service: PriceParameterService) {}


  @Query(() => PriceParameterPage, { name: 'getPriceParameter' })
  async getPriceParameter(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => PriceParameter, { name: 'createPriceParameter' })
  async createPriceParameter(@Args('createPriceParameter') input: CreatePriceParameterInput) {
    return this.service.create(input);
  }

  @Mutation(() => PriceParameter, { name: 'updatePriceParameter' })
  async updatePriceParameter(@Args('updatePriceParameter') input: UpdatePriceParameterInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removePriceParameter' })
  async removePriceParameter(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
