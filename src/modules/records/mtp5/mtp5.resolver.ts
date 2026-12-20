import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp5 } from './mtp5.entity';
import { Mtp5Service } from './mtp5.service';
import { CreateMtp5Input, UpdateMtp5Input } from './mtp5.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp5Page')
export class Mtp5Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp5], { nullable: 'items' })
  items: Mtp5[];
}

@Resolver(() => Mtp5)
export class Mtp5Resolver {
  constructor(private readonly service: Mtp5Service) {}

  @Query(() => Mtp5Page, { name: 'mtp5Aggregates' })
  async mtp5Aggregates(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp5, { name: 'createMtp5' })
  async createMtp5(@Args('input') input: CreateMtp5Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp5, { name: 'updateMtp5' })
  async updateMtp5(@Args('input') input: UpdateMtp5Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp5' })
  async deleteMtp5(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
