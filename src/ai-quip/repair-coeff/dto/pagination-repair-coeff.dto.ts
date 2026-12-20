import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { RepairCoeffDto } from './repair-coeff.dto';

@ObjectType()
export class RepairCoeffPaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [RepairCoeffDto], {
    description: 'Lista de coeficientes de reparación',
  })
  @AutoMap(() => [RepairCoeffDto])
  items: RepairCoeffDto[];
}
