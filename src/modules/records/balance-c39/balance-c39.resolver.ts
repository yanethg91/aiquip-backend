import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { BalanceC39 } from './balance-c39.entity';
import { BalanceC39Service } from './balance-c39.service';
import { CreateBalanceC39Input, UpdateBalanceC39Input } from './balance-c39.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('BalanceC39Page')
export class BalanceC39Page {
  @Field(() => Int)
  count: number;

  @Field(() => [BalanceC39], { nullable: 'items' })
  items: BalanceC39[];
}

@Resolver(() => BalanceC39)
export class BalanceC39Resolver {
  constructor(private readonly service: BalanceC39Service) {}

  @Query(() => BalanceC39Page, { name: 'balanceC3901' })
  async balanceC3901(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => BalanceC39, { name: 'createBalanceC39' })
  async createBalanceC39(@Args('input') input: CreateBalanceC39Input) {
    return this.service.create(input);
  }

  @Mutation(() => BalanceC39, { name: 'updateBalanceC39' })
  async updateBalanceC39(@Args('input') input: UpdateBalanceC39Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteBalanceC39' })
  async deleteBalanceC39(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
