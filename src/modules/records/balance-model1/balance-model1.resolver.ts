import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { BalanceModel1 } from './balance-model1.entity';
import { BalanceModel1Service } from './balance-model1.service';
import { CreateBalanceModel1Input, UpdateBalanceModel1Input } from './balance-model1.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('BalanceModel1Page')
export class BalanceModel1Page {
  @Field(() => Int)
  count: number;

  @Field(() => [BalanceModel1], { nullable: 'items' })
  items: BalanceModel1[];
}

@Resolver(() => BalanceModel1)
export class BalanceModel1Resolver {
  constructor(private readonly service: BalanceModel1Service) {}

  @Query(() => BalanceModel1Page, { name: 'balanceModel1Records' })
  async balanceModel1Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => BalanceModel1, { name: 'createBalanceModel1' })
  async createBalanceModel1(@Args('input') input: CreateBalanceModel1Input) {
    return this.service.create(input);
  }

  @Mutation(() => BalanceModel1, { name: 'updateBalanceModel1' })
  async updateBalanceModel1(@Args('input') input: UpdateBalanceModel1Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteBalanceModel1' })
  async deleteBalanceModel1(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
