import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AnalysisC38_1Dto } from './analysis-c38-1.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutAnalysisC38_1')
export class AnalysisC38_1DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [AnalysisC38_1Dto], { nullable: true })
  items: AnalysisC38_1Dto[];

  constructor(items: AnalysisC38_1Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
