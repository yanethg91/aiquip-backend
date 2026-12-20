import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Nt3 } from './nt3.entity';
import { Nt3Service } from './nt3.service';
import { CreateNt3Input, UpdateNt3Input } from './nt3.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Nt3Page')
export class Nt3Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Nt3], { nullable: 'items' })
  items: Nt3[];
}

@Resolver(() => Nt3)
export class Nt3Resolver {
  constructor(private readonly service: Nt3Service) {}

  @Query(() => Nt3Page, { name: 'nt3Registers' })
  async nt3Registers(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Nt3, { name: 'createNt3' })
  async createNt3(@Args('input') input: CreateNt3Input) {
    return this.service.create(input);
  }

  @Mutation(() => Nt3, { name: 'updateNt3' })
  async updateNt3(@Args('input') input: UpdateNt3Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteNt3' })
  async deleteNt3(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
