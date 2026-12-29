import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Form126254 } from './form126254.entity';
import { Form126254Service, Form126254AcumuladaDTO } from './form126254.service';
import { CreateForm126254Input, UpdateForm126254Input } from './form126254.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

@ObjectType('Form126254Page')
export class Form126254Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Form126254], { nullable: 'items' })
  items: Form126254[];
}

@Resolver(() => Form126254)
export class Form126254Resolver {
  constructor(private readonly service: Form126254Service) {}

  @Query(() => Form126254Page, { name: 'form126_254Records' })
  async form126_254Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-24: acumulado anual del 126-254 por indicador (hasta 33). */
  @Query(() => Form126254AcumuladaDTO, { name: 'form126254AcumuladaAnual' })
  async form126254AcumuladaAnual(@Args('year', { type: () => String }) year: string) {
    return this.service.acumuladoAnual(year);
  }

  @Mutation(() => Form126254, { name: 'createForm126_254' })
  async createForm126_254(@Args('input') input: CreateForm126254Input) {
    return this.service.create(input);
  }

  @Mutation(() => Form126254, { name: 'updateForm126_254' })
  async updateForm126_254(@Args('input') input: UpdateForm126254Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteForm126_254' })
  async deleteForm126_254(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
