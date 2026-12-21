import { Field, Int, ObjectType } from '@nestjs/graphql';
import { InvDecommissioningDocumentDto } from './inv-decommissioning-document.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutInvDecommissioningDocument')
export class InvDecommissioningDocumentDtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [InvDecommissioningDocumentDto], { nullable: true })
  items: InvDecommissioningDocumentDto[];

  constructor(items: InvDecommissioningDocumentDto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
