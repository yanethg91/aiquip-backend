import { Field, Int } from '@nestjs/graphql';
import { Structure } from '../entities/structure.entity';

export class StructurePaginateDto {
  @Field(() => Int, { description: 'Cantidad total de elementos' })
  count: number;

  @Field(() => [Structure], { description: 'Listado de elementos paginados' })
  items: Structure[];
}
