import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AnalysisC37Dto } from './analysis-c37.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutAnalysisC37')
export class AnalysisC37DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [AnalysisC37Dto], { nullable: true })
  items: AnalysisC37Dto[];

  constructor(items: AnalysisC37Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
