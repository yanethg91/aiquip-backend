import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceC3901Dto } from './balance-c39-01.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutBalanceC3901')
export class BalanceC3901DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [BalanceC3901Dto], { nullable: true })
  items: BalanceC3901Dto[];

  constructor(items: BalanceC3901Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
