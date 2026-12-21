import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AnalysisC38_2Dto } from './analysis-c38-2.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutAnalysisC38_2')
export class AnalysisC38_2DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [AnalysisC38_2Dto], { nullable: true })
  items: AnalysisC38_2Dto[];

  constructor(items: AnalysisC38_2Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
