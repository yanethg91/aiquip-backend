import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateFuelCostRuleInput } from './create-fuel-cost-rule.input';

@InputType()
export class UpdateFuelCostRuleInput extends PartialType(
  CreateFuelCostRuleInput,
) {
  @Field(() => String, { description: 'ID de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
