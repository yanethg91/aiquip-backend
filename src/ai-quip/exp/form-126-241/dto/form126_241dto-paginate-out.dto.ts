import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Form126_241Dto } from './form-126-241.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutForm126_241')
export class Form126_241DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Form126_241Dto], { nullable: true })
  items: Form126_241Dto[];

  constructor(items: Form126_241Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
