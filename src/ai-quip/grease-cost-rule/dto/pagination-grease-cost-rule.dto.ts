import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { GreaseCostRuleDto } from './grease-cost-rule.dto';

@ObjectType()
export class GreaseCostRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [GreaseCostRuleDto], {
    description: 'Lista de reglas de costo de grasa',
  })
  @AutoMap(() => [GreaseCostRuleDto])
  items: GreaseCostRuleDto[];
}
