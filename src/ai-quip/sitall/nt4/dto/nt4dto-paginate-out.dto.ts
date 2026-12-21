import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Nt4Dto } from './nt4.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutNt4')
export class Nt4DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Nt4Dto], { nullable: true })
  items: Nt4Dto[];

  constructor(items: Nt4Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
