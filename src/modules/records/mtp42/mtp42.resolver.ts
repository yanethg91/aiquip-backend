import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Mtp42 } from './mtp42.entity';
import { Mtp42Service } from './mtp42.service';
import { CreateMtp42Input, UpdateMtp42Input } from './mtp42.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Mtp42Page')
export class Mtp42Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Mtp42], { nullable: 'items' })
  items: Mtp42[];
}

@Resolver(() => Mtp42)
export class Mtp42Resolver {
  constructor(private readonly service: Mtp42Service) {}

  @Query(() => Mtp42Page, { name: 'mtp42Records' })
  async mtp42Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  @Mutation(() => Mtp42, { name: 'createMtp42' })
  async createMtp42(@Args('input') input: CreateMtp42Input) {
    return this.service.create(input);
  }

  @Mutation(() => Mtp42, { name: 'updateMtp42' })
  async updateMtp42(@Args('input') input: UpdateMtp42Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteMtp42' })
  async deleteMtp42(@Args('id', { type: () => [ID] }) id: number[]) {
    return this.service.remove(id);
  }
}
