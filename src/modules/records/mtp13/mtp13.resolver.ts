import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp13 } from './mtp13.entity';
import { Mtp13Service } from './mtp13.service';
import { CreateMtp13Input, UpdateMtp13Input } from './mtp13.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp13Page')
export class Mtp13Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp13], { nullable: 'items' })
  items: Mtp13[];
}

@Resolver(() => Mtp13)
export class Mtp13Resolver {
  constructor(private readonly service: Mtp13Service) {}

  @Query(() => Mtp13Page, { name: 'mtp13Records' })
  async mtp13Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp13, { name: 'createMtp13' })
  async createMtp13(@Args('input') input: CreateMtp13Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp13, { name: 'updateMtp13' })
  async updateMtp13(@Args('input') input: UpdateMtp13Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp13' })
  async deleteMtp13(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
