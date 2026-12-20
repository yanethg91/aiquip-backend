import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { SocialChargeRuleDto } from './social-charge-rule.dto';

@ObjectType()
export class SocialChargeRulePaginationDtoOut {
  @Field(() => Int, { description: 'Total de registros' })
  @AutoMap()
  count: number;

  @Field(() => [SocialChargeRuleDto], {
    description: 'Lista de reglas de cargas sociales',
  })
  @AutoMap(() => [SocialChargeRuleDto])
  items: SocialChargeRuleDto[];
}
