import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceModel2Dto } from './balance-model2.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutBalanceModel2')
export class BalanceModel2DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [BalanceModel2Dto], { nullable: true })
  items: BalanceModel2Dto[];

  constructor(items: BalanceModel2Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
