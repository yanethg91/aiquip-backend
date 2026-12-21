import { Field, Int, ObjectType } from '@nestjs/graphql';
import { T4Dto } from './t4.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutT4')
export class T4DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [T4Dto], { nullable: true })
  items: T4Dto[];

  constructor(items: T4Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
