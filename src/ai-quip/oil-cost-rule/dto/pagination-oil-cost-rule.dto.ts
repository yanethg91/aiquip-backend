import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { OilCostRuleDto } from './oil-cost-rule.dto';

@ObjectType()
export class OilCostRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [OilCostRuleDto], {
    description: 'Lista de reglas de costo de aceite',
  })
  @AutoMap(() => [OilCostRuleDto])
  items: OilCostRuleDto[];
}
