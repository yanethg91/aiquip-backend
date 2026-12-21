import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceC3902Dto } from './balance-c39-02.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutBalanceC3902')
export class BalanceC3902DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [BalanceC3902Dto], { nullable: true })
  items: BalanceC3902Dto[];

  constructor(items: BalanceC3902Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
