import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { LaborCostRuleDto } from './labor-cost-rule.dto';

@ObjectType()
export class LaborCostRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [LaborCostRuleDto], {
    description: 'Lista de reglas de costo de mano de obra',
  })
  @AutoMap(() => [LaborCostRuleDto])
  items: LaborCostRuleDto[];
}
