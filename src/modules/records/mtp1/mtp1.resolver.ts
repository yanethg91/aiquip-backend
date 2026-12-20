import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp1 } from './mtp1.entity';
import { Mtp1Service } from './mtp1.service';
import { CreateMtp1Input, UpdateMtp1Input } from './mtp1.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp1Page')
export class Mtp1Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp1], { nullable: 'items' })
  items: Mtp1[];
}

@Resolver(() => Mtp1)
export class Mtp1Resolver {
  constructor(private readonly service: Mtp1Service) {}

  @Query(() => Mtp1Page, { name: 'mtp1Plans' })
  async mtp1Plans(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp1, { name: 'createMtp1' })
  async createMtp1(@Args('input') input: CreateMtp1Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp1, { name: 'updateMtp1' })
  async updateMtp1(@Args('input') input: UpdateMtp1Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp1' })
  async deleteMtp1(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
