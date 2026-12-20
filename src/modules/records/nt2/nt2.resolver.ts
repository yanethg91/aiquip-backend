import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Nt2 } from './nt2.entity';
import { Nt2Service } from './nt2.service';
import { CreateNt2Input, UpdateNt2Input } from './nt2.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Nt2Page')
export class Nt2Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Nt2], { nullable: 'items' })
  items: Nt2[];
}

@Resolver(() => Nt2)
export class Nt2Resolver {
  constructor(private readonly service: Nt2Service) {}

  @Query(() => Nt2Page, { name: 'nt2WorkOrders' })
  async nt2WorkOrders(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Nt2, { name: 'createNt2' })
  async createNt2(@Args('input') input: CreateNt2Input) {
    return this.service.create(input);
  }

  @Mutation(() => Nt2, { name: 'updateNt2' })
  async updateNt2(@Args('input') input: UpdateNt2Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteNt2' })
  async deleteNt2(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
