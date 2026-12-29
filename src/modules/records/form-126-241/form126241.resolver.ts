import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Form126241 } from './form126241.entity';
import { Form126241Service, Form126241TrimestralDTO } from './form126241.service';
import { CreateForm126241Input, UpdateForm126241Input } from './form126241.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Form126241Page')
export class Form126241Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Form126241], { nullable: 'items' })
  items: Form126241[];
}

@Resolver(() => Form126241)
export class Form126241Resolver {
  constructor(private readonly service: Form126241Service) {}

  @Query(() => Form126241Page, { name: 'form126_241Records' })
  async form126_241Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-23: acumulado trimestral del 126-241-01 (producción física). */
  @Query(() => Form126241TrimestralDTO, { name: 'form126241Trimestral' })
  async form126241Trimestral(
    @Args('year', { type: () => String }) year: string,
    @Args('trimestre', { type: () => Int }) trimestre: number,
  ) {
    return this.service.trimestralAcumulada(year, trimestre);
  }

  @Mutation(() => Form126241, { name: 'createForm126_241' })
  async createForm126_241(@Args('input') input: CreateForm126241Input) {
    return this.service.create(input);
  }

  @Mutation(() => Form126241, { name: 'updateForm126_241' })
  async updateForm126_241(@Args('input') input: UpdateForm126241Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteForm126_241' })
  async deleteForm126_241(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
