import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AnalysisC35Dto } from './analysis-c35.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutAnalysisC35')
export class AnalysisC35DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [AnalysisC35Dto], { nullable: true })
  items: AnalysisC35Dto[];

  constructor(items: AnalysisC35Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
