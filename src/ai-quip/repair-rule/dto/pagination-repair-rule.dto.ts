import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { RepairRuleDto } from './repair-rule.dto';

@ObjectType()
export class RepairRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [RepairRuleDto], {
    description: 'Lista de reglas de reparacion',
  })
  @AutoMap(() => [RepairRuleDto])
  items: RepairRuleDto[];
}
