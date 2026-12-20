import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { BalanceModel2 } from './balance-model2.entity';
import { BalanceModel2Service } from './balance-model2.service';
import { CreateBalanceModel2Input, UpdateBalanceModel2Input } from './balance-model2.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('BalanceModel2Page')
export class BalanceModel2Page {
  @Field(() => Int)
  count: number;

  @Field(() => [BalanceModel2], { nullable: 'items' })
  items: BalanceModel2[];
}

@Resolver(() => BalanceModel2)
export class BalanceModel2Resolver {
  constructor(private readonly service: BalanceModel2Service) {}

  @Query(() => BalanceModel2Page, { name: 'balanceModel2Records' })
  async balanceModel2Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => BalanceModel2, { name: 'createBalanceModel2' })
  async createBalanceModel2(@Args('input') input: CreateBalanceModel2Input) {
    return this.service.create(input);
  }

  @Mutation(() => BalanceModel2, { name: 'updateBalanceModel2' })
  async updateBalanceModel2(@Args('input') input: UpdateBalanceModel2Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteBalanceModel2' })
  async deleteBalanceModel2(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
