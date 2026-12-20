import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Nt4 } from './nt4.entity';
import { Nt4Service } from './nt4.service';
import { CreateNt4Input, UpdateNt4Input } from './nt4.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Nt4Page')
export class Nt4Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Nt4], { nullable: 'items' })
  items: Nt4[];
}

@Resolver(() => Nt4)
export class Nt4Resolver {
  constructor(private readonly service: Nt4Service) {}

  @Query(() => Nt4Page, { name: 'nt4ProductionOrders' })
  async nt4ProductionOrders(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Nt4, { name: 'createNt4' })
  async createNt4(@Args('input') input: CreateNt4Input) {
    return this.service.create(input);
  }

  @Mutation(() => Nt4, { name: 'updateNt4' })
  async updateNt4(@Args('input') input: UpdateNt4Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteNt4' })
  async deleteNt4(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
