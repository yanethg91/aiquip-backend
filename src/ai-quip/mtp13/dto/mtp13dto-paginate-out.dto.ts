import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Mtp13Dto } from './mtp13.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutMtp13')
export class Mtp13DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Mtp13Dto], { nullable: true })
  items: Mtp13Dto[];

  constructor(items: Mtp13Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
