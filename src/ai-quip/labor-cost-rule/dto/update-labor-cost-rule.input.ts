import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateLaborCostRuleInput } from './create-labor-cost-rule.input';

@InputType()
export class UpdateLaborCostRuleInput extends PartialType(
  CreateLaborCostRuleInput,
) {
  @Field(() => String, { description: 'ID de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
