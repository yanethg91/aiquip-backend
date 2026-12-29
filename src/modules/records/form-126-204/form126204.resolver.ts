import { Args, Field, ID, Int, Mutation, ObjectType, Query, Resolver } from '@nestjs/graphql';
import { Form126204 } from './form126204.entity';
import { Form126204Service } from './form126204.service';
import { CreateForm126204Input, UpdateForm126204Input } from './form126204.input';
import { PaginateDTO } from '../../../common/dto/paginate.dto';

/** RF-EXP-22: acumulado trimestral por clave del 126-204-01. */
@ObjectType('Form126204TrimestralMes')
export class Form126204TrimestralMes {
  @Field(() => String)
  month: string;

  @Field(() => Number)
  valor: number;
}

@ObjectType('Form126204TrimestralRow')
export class Form126204TrimestralRow {
  @Field(() => String)
  clave: string;

  @Field(() => String, { nullable: true })
  descripcion: string;

  @Field(() => Number)
  acumuladoTrimestre: number;

  @Field(() => [Form126204TrimestralMes], { nullable: 'items' })
  porMes: Form126204TrimestralMes[];
}

@ObjectType('Form126204Page')
export class Form126204Page {
  @Field(() => Int)
  count: number;

  @Field(() => [Form126204], { nullable: 'items' })
  items: Form126204[];
}

@Resolver(() => Form126204)
export class Form126204Resolver {
  constructor(private readonly service: Form126204Service) {}

  @Query(() => Form126204Page, { name: 'form126_204Records' })
  async form126_204Records(@Args('paginationDto', { nullable: true }) paginationDto?: PaginateDTO) {
    return this.service.findPaginated(paginationDto);
  }

  /** RF-EXP-22: variante -01 trimestral acumulada del 126-204. */
  @Query(() => [Form126204TrimestralRow], { name: 'form126204Trimestral' })
  async form126204Trimestral(
    @Args('year', { type: () => String }) year: string,
    @Args('trimestre', { type: () => Int }) trimestre: number,
  ) {
    return this.service.trimestralAcumulada(year, trimestre);
  }

  @Mutation(() => Form126204, { name: 'createForm126_204' })
  async createForm126_204(@Args('input') input: CreateForm126204Input) {
    return this.service.create(input);
  }

  @Mutation(() => Form126204, { name: 'updateForm126_204' })
  async updateForm126_204(@Args('input') input: UpdateForm126204Input) {
    return this.service.update(input);
  }

  @Mutation(() => Boolean, { name: 'deleteForm126_204' })
  async deleteForm126_204(@Args('id', { type: () => [ID] }) id: string[]) {
    return this.service.remove(id);
  }
}
