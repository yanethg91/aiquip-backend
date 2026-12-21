import { Field, Int, ObjectType } from '@nestjs/graphql';
import { WorkOrderC32ADto } from './work-order-c32a.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutWorkOrderC32A')
export class WorkOrderC32ADtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [WorkOrderC32ADto], { nullable: true })
  items: WorkOrderC32ADto[];

  constructor(items: WorkOrderC32ADto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
