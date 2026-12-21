import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Nt1Dto } from './nt1.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutNt1')
export class Nt1DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Nt1Dto], { nullable: true })
  items: Nt1Dto[];

  constructor(items: Nt1Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
