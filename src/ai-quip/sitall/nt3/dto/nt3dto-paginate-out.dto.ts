import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Nt3Dto } from './nt3.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutNt3')
export class Nt3DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Nt3Dto], { nullable: true })
  items: Nt3Dto[];

  constructor(items: Nt3Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
