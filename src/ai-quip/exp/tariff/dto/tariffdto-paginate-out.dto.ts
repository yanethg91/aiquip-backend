import { Field, Int, ObjectType } from '@nestjs/graphql';
import { TariffDto } from './tariff.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutTariff')
export class TariffDtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [TariffDto], { nullable: true })
  items: TariffDto[];

  constructor(items: TariffDto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
