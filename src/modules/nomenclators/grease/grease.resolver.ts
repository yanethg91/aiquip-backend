import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Grease } from './grease.entity';
import { GreaseService } from './grease.service';
import { CreateGreaseInput, UpdateGreaseInput } from './grease.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('GreasePage')
export class GreasePage {
  @Field(() => Int)
  count: number;

  @Field(() => [Grease], { nullable: 'items' })
  items: Grease[];
}

@Resolver(() => Grease)
export class GreaseResolver {
  constructor(private readonly service: GreaseService) {}


  @Query(() => GreasePage, { name: 'getGrease' })
  async getGrease(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => Grease, { name: 'createGrease' })
  async createGrease(@Args('createGrease') input: CreateGreaseInput) {
    return this.service.create(input);
  }

  @Mutation(() => Grease, { name: 'updateGrease' })
  async updateGrease(@Args('updateGrease') input: UpdateGreaseInput) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeGrease' })
  async removeGrease(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
