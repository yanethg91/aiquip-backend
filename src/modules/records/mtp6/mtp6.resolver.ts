import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp6 } from './mtp6.entity';
import { Mtp6Service } from './mtp6.service';
import { CreateMtp6Input, UpdateMtp6Input } from './mtp6.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp6Page')
export class Mtp6Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp6], { nullable: 'items' })
  items: Mtp6[];
}

@Resolver(() => Mtp6)
export class Mtp6Resolver {
  constructor(private readonly service: Mtp6Service) {}

  @Query(() => Mtp6Page, { name: 'mtp6Records' })
  async mtp6Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp6, { name: 'createMtp6' })
  async createMtp6(@Args('input') input: CreateMtp6Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp6, { name: 'updateMtp6' })
  async updateMtp6(@Args('input') input: UpdateMtp6Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp6' })
  async deleteMtp6(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
