import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { FuelCostRuleDto } from './fuel-cost-rule.dto';

@ObjectType()
export class FuelCostRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [FuelCostRuleDto], {
    description: 'Lista de reglas de costo de combustible',
  })
  @AutoMap(() => [FuelCostRuleDto])
  items: FuelCostRuleDto[];
}
