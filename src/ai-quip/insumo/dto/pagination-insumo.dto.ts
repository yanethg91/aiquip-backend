import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { InsumoDto } from './insumo.dto';

@ObjectType()
export class InsumoPaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [InsumoDto], { description: 'Lista de insumos' })
  @AutoMap(() => [InsumoDto])
  items: InsumoDto[];
}
