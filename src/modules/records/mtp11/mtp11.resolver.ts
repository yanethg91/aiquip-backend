import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp11 } from './mtp11.entity';
import { Mtp11Service } from './mtp11.service';
import { CreateMtp11Input, UpdateMtp11Input } from './mtp11.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp11Page')
export class Mtp11Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp11], { nullable: 'items' })
  items: Mtp11[];
}

@Resolver(() => Mtp11)
export class Mtp11Resolver {
  constructor(private readonly service: Mtp11Service) {}

  @Query(() => Mtp11Page, { name: 'mtp11Logbook' })
  async mtp11Logbook(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp11, { name: 'createMtp11' })
  async createMtp11(@Args('input') input: CreateMtp11Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp11, { name: 'updateMtp11' })
  async updateMtp11(@Args('input') input: UpdateMtp11Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp11' })
  async deleteMtp11(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
