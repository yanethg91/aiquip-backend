import { Validate } from '@nestjs/class-validator';
import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';
import { CharactersValidators } from '../../../../common/validators/ten-charasters.validator';
import { EquipmentBatteryRules } from '../../../../config/rules/equipment-battery.rules';

@InputType()
export class CreateEquipmentBatteryInput {
  @Field(() => Int, {
    description: EquipmentBatteryRules.amperageDescription,
    nullable: EquipmentBatteryRules.amperageNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['amperage', 10])
  amperage: number;

  @Field(() => Int, {
    description: EquipmentBatteryRules.voltageDescription,
    nullable: EquipmentBatteryRules.voltageNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['voltage', 10])
  voltage: number;

  @Field(() => Int, {
    description: EquipmentBatteryRules.amountDescription,
    nullable: EquipmentBatteryRules.amountNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['amount', 2])
  amount: number;
}
