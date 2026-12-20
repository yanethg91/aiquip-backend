import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateCapitalCostRuleInput } from './create-capital-cost-rule.input';

@InputType()
export class UpdateCapitalCostRuleInput extends PartialType(
  CreateCapitalCostRuleInput,
) {
  @Field(() => String, { description: 'ID de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
