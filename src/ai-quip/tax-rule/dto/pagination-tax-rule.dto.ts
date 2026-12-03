import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { TaxRuleDto } from './tax-rule.dto';

@ObjectType()
export class TaxRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [TaxRuleDto], { description: 'Lista de reglas de impuesto' })
  @AutoMap(() => [TaxRuleDto])
  items: TaxRuleDto[];
}
