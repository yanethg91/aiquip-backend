import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Mtp8Dto } from './mtp8.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutMtp8')
export class Mtp8DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Mtp8Dto], { nullable: true })
  items: Mtp8Dto[];

  constructor(items: Mtp8Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
