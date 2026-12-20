import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { PriceParameterDto } from './price-parameter.dto';

@ObjectType()
export class PriceParameterPaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [PriceParameterDto], {
    description: 'Lista de parámetros de precio',
  })
  @AutoMap(() => [PriceParameterDto])
  items: PriceParameterDto[];
}
