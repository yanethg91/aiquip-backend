import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Mtp12Dto } from './mtp12.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutMtp12')
export class Mtp12DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Mtp12Dto], { nullable: true })
  items: Mtp12Dto[];

  constructor(items: Mtp12Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
