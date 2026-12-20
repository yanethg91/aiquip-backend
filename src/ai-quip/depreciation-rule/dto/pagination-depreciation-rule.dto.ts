import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { DepreciationRuleDto } from './depreciation-rule.dto';

@ObjectType()
export class DepreciationRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [DepreciationRuleDto], {
    description: 'Lista de reglas de depreciacion',
  })
  @AutoMap(() => [DepreciationRuleDto])
  items: DepreciationRuleDto[];
}
