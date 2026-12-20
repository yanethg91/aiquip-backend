import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Model126254 } from './model126254.entity';
import { Model126254Service } from './model126254.service';
import { CreateModel126254Input, UpdateModel126254Input } from './model126254.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Model126254Page')
export class Model126254Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Model126254], { nullable: 'items' })
  items: Model126254[];
}

@Resolver(() => Model126254)
export class Model126254Resolver {
  constructor(private readonly service: Model126254Service) {}


  @Query(() => Model126254Page, { name: 'getModel126254' })
  async getModel126254(@Args('paginateDto', { nullable: true }) paginateDto?: PaginateDTO) {
    return this.service.findPaginated(paginateDto);
  }

  @Mutation(() => Model126254, { name: 'createModel126254' })
  async createModel126254(@Args('createModel126254') input: CreateModel126254Input) {
    return this.service.create(input);
  }

  @Mutation(() => Model126254, { name: 'updateModel126254' })
  async updateModel126254(@Args('updateModel126254') input: UpdateModel126254Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'removeModel126254' })
  async removeModel126254(@Args('ids', { type: () => [ID], nullable: true }) ids: string[]) {
    return this.service.remove(ids ?? []);
  }
}
