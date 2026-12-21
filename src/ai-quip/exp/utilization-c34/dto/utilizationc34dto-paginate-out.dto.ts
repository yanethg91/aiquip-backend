import { Field, Int, ObjectType } from '@nestjs/graphql';
import { UtilizationC34Dto } from './utilization-c34.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutUtilizationC34')
export class UtilizationC34DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [UtilizationC34Dto], { nullable: true })
  items: UtilizationC34Dto[];

  constructor(items: UtilizationC34Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
