import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Oil } from './oil.entity';
import { OilService } from './oil.service';
import { CreateOilInput, UpdateOilInput } from './oil.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('OilPage')
export class OilPage {
  @Field(() => Int)
  count: number;

  @Field(() => [Oil], { nullable: 'items' })
  items: Oil[];
}

@Resolver(() => Oil)
export class OilResolver {
  constructor(private readonly service: OilService) {}


  @Query(() => OilPage, { name: 'getOil' })
  async getOil(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => Oil, { name: 'createOil' })
  async createOil(@Args('createOil') input: CreateOilInput) {
    return this.service.create(input);
  }

  @Mutation(() => Oil, { name: 'updateOil' })
  async updateOil(@Args('updateOil') input: UpdateOilInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeOil' })
  async removeOil(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
