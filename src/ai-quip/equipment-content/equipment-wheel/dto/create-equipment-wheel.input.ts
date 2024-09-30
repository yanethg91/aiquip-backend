import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNotEmpty, Validate } from 'class-validator';
import { EquipmentWheelRules } from 'src/config/rules/equipment-wheel.rules';
import { CharactersValidators } from '../../../../common/validators/ten-charasters.validator';

@InputType()
export class CreateEquipmentWheelInput {
  @Field(() => Int, {
    description: EquipmentWheelRules.rinDescription,
    nullable: EquipmentWheelRules.rinNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['rin', 8])
  rin: number;

  @Field(() => String, {
    description: EquipmentWheelRules.measureDescription,
    nullable: EquipmentWheelRules.measureNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['measure', 20])
  measure: string;

  @Field(() => Int, {
    description: EquipmentWheelRules.amountDescription,
    nullable: EquipmentWheelRules.amountNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['amount', 2])
  amount: number;
}
