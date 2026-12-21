import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceC3903Dto } from './balance-c39-03.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutBalanceC3903')
export class BalanceC3903DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [BalanceC3903Dto], { nullable: true })
  items: BalanceC3903Dto[];

  constructor(items: BalanceC3903Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
