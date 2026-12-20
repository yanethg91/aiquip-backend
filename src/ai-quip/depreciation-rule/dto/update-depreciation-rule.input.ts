import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateDepreciationRuleInput } from './create-depreciation-rule.input';

@InputType()
export class UpdateDepreciationRuleInput extends PartialType(
  CreateDepreciationRuleInput,
) {
  @Field(() => String, { description: 'ID de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
