import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Mtp42Dto } from './mtp4-2.dto';

/** Salida paginada concreta (items tipados para el frontend). */
@ObjectType('PaginateOutMtp42')
export class Mtp42DtoPaginateOutDto {
  @Field(() => Int)
  count: number;

  @Field(() => Int, { nullable: true })
  page: number;

  @Field(() => Int, { nullable: true })
  limit: number;

  @Field(() => Int, { nullable: true })
  totalPages: number;

  @Field(() => [Mtp42Dto], { nullable: true })
  items: Mtp42Dto[];

  constructor(items: Mtp42Dto[] = [], count = 0, page = 1, limit = 10) {
    this.items = items ?? [];
    this.count = count;
    this.page = page;
    this.limit = limit;
    this.totalPages = limit > 0 ? Math.ceil(count / limit) : 0;
  }
}
