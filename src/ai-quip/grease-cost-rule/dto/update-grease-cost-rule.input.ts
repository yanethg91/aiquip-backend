import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateGreaseCostRuleInput } from './create-grease-cost-rule.input';

@InputType()
export class UpdateGreaseCostRuleInput extends PartialType(
  CreateGreaseCostRuleInput,
) {
  @Field(() => String, { description: 'ID de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
