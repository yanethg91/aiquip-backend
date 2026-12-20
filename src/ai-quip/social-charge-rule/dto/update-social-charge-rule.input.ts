import { Field, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from 'class-validator';
import { CreateSocialChargeRuleInput } from './create-social-charge-rule.input';

@InputType()
export class UpdateSocialChargeRuleInput extends PartialType(
  CreateSocialChargeRuleInput,
) {
  @Field(() => String, { description: 'ID de la regla', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  id: string;
}
