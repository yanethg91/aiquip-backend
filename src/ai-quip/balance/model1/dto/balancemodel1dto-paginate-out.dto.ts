import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BalanceModel1Dto } from './balance-model1.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutBalanceModel1')
export class BalanceModel1DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [BalanceModel1Dto], { nullable: true })
  items: BalanceModel1Dto[];

  constructor(items: BalanceModel1Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
