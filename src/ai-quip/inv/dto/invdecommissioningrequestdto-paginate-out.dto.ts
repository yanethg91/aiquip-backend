import { Field, Int, ObjectType } from '@nestjs/graphql';
import { InvDecommissioningRequestDto } from './inv-decommissioning-request.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutInvDecommissioningRequest')
export class InvDecommissioningRequestDtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [InvDecommissioningRequestDto], { nullable: true })
  items: InvDecommissioningRequestDto[];

  constructor(items: InvDecommissioningRequestDto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
