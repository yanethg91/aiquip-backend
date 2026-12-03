import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { ProfitRuleDto } from './profit-rule.dto';

@ObjectType()
export class ProfitRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [ProfitRuleDto], { description: 'Lista de reglas de utilidad' })
  @AutoMap(() => [ProfitRuleDto])
  items: ProfitRuleDto[];
}
