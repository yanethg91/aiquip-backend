import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Nt1 } from './nt1.entity';
import { Nt1Service } from './nt1.service';
import { CreateNt1Input, UpdateNt1Input } from './nt1.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Nt1Page')
export class Nt1Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Nt1], { nullable: 'items' })
  items: Nt1[];
}

@Resolver(() => Nt1)
export class Nt1Resolver {
  constructor(private readonly service: Nt1Service) {}

  @Query(() => Nt1Page, { name: 'nt1Receptions' })
  async nt1Receptions(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Nt1, { name: 'createNt1' })
  async createNt1(@Args('input') input: CreateNt1Input) {
    return this.service.create(input);
  }

  @Mutation(() => Nt1, { name: 'updateNt1' })
  async updateNt1(@Args('input') input: UpdateNt1Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteNt1' })
  async deleteNt1(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
