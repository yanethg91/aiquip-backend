import { Field, Int, ObjectType } from '@nestjs/graphql';
import { InvTechnicalSheetDto } from './inv-technical-sheet.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutInvTechnicalSheet')
export class InvTechnicalSheetDtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [InvTechnicalSheetDto], { nullable: true })
  items: InvTechnicalSheetDto[];

  constructor(items: InvTechnicalSheetDto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
