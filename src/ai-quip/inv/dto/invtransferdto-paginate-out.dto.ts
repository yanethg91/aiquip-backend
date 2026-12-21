import { Field, Int, ObjectType } from '@nestjs/graphql';
import { InvTransferDto } from './inv-transfer.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutInvTransfer')
export class InvTransferDtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [InvTransferDto], { nullable: true })
  items: InvTransferDto[];

  constructor(items: InvTransferDto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
