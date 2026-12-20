import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { CapitalCostRuleDto } from './capital-cost-rule.dto';

@ObjectType()
export class CapitalCostRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [CapitalCostRuleDto], {
    description: 'Lista de reglas de costo de capital',
  })
  @AutoMap(() => [CapitalCostRuleDto])
  items: CapitalCostRuleDto[];
}
