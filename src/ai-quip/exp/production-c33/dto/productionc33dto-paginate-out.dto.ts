import { Field, Int, ObjectType } from '@nestjs/graphql';
import { ProductionC33Dto } from './production-c33.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutProductionC33')
export class ProductionC33DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [ProductionC33Dto], { nullable: true })
  items: ProductionC33Dto[];

  constructor(items: ProductionC33Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
