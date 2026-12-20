import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp9 } from './mtp9.entity';
import { Mtp9Service } from './mtp9.service';
import { CreateMtp9Input, UpdateMtp9Input } from './mtp9.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp9Page')
export class Mtp9Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp9], { nullable: 'items' })
  items: Mtp9[];
}

@Resolver(() => Mtp9)
export class Mtp9Resolver {
  constructor(private readonly service: Mtp9Service) {}

  @Query(() => Mtp9Page, { name: 'mtp9Reports' })
  async mtp9Reports(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp9, { name: 'createMtp9' })
  async createMtp9(@Args('input') input: CreateMtp9Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp9, { name: 'updateMtp9' })
  async updateMtp9(@Args('input') input: UpdateMtp9Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp9' })
  async deleteMtp9(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
