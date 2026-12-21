import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Mtp9Dto } from './mtp9.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutMtp9')
export class Mtp9DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Mtp9Dto], { nullable: true })
  items: Mtp9Dto[];

  constructor(items: Mtp9Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
