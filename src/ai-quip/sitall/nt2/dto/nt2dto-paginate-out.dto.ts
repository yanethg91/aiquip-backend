import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Nt2Dto } from './nt2.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutNt2')
export class Nt2DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Nt2Dto], { nullable: true })
  items: Nt2Dto[];

  constructor(items: Nt2Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
