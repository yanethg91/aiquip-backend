import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { T4 } from './t4.entity';
import { T4Service } from './t4.service';
import { CreateT4Input, UpdateT4Input } from './t4.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('T4Page')
export class T4Page {
  @Field(() => Int)
  count: number;

  @Field(() => [T4], { nullable: 'items' })
  items: T4[];
}

@Resolver(() => T4)
export class T4Resolver {
  constructor(private readonly service: T4Service) {}

  @Query(() => T4Page, { name: 't4Tags' })
  async t4Tags(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => T4, { name: 'createT4' })
  async createT4(@Args('input') input: CreateT4Input) {
    return this.service.create(input);
  }

  @Mutation(() => T4, { name: 'updateT4' })
  async updateT4(@Args('input') input: UpdateT4Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteT4' })
  async deleteT4(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
