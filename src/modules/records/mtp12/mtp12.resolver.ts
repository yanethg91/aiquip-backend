import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp12 } from './mtp12.entity';
import { Mtp12Service } from './mtp12.service';
import { CreateMtp12Input, UpdateMtp12Input } from './mtp12.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp12Page')
export class Mtp12Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp12], { nullable: 'items' })
  items: Mtp12[];
}

@Resolver(() => Mtp12)
export class Mtp12Resolver {
  constructor(private readonly service: Mtp12Service) {}

  @Query(() => Mtp12Page, { name: 'mtp12Norms' })
  async mtp12Norms(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp12, { name: 'createMtp12' })
  async createMtp12(@Args('input') input: CreateMtp12Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp12, { name: 'updateMtp12' })
  async updateMtp12(@Args('input') input: UpdateMtp12Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp12' })
  async deleteMtp12(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
