import { Field, InputType, Int } from '@nestjs/graphql';
import { IsNotEmpty, IsUUID, Validate } from 'class-validator';
import { EngineType } from '../../../../ai-quip/engine-type/entities/engine-type.entity';
import { Uom } from '../../../../ai-quip/uom/entities/uom.entity';
import { CharactersValidators } from '../../../../common/validators/ten-charasters.validator';
import { EquipmentEngineRules } from '../../../../config/rules/equipment-engine.rules';

@InputType()
export class CreateEquipmentEngineInput {
  @Field(() => String, {
    description: EquipmentEngineRules.serialNumberDescription,
    nullable: EquipmentEngineRules.serialNumberNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['serial number', 10])
  serialNumber: string;

  @Field(() => String, {
    description: EquipmentEngineRules.brandModelDescription,
    nullable: EquipmentEngineRules.brandModelNull,
  })
  brandModel: string;

  @Field(() => Int, {
    description: EquipmentEngineRules.powerDescription,
    nullable: EquipmentEngineRules.powerNull,
  })
  @IsNotEmpty()
  @Validate(CharactersValidators, ['power', 4])
  power: number;

  // FK

  @Field(() => String, {
    description: EquipmentEngineRules.engineTypeDescription,
    nullable: EquipmentEngineRules.engineTypeNull,
  })
  @IsNotEmpty()
  @IsUUID()
  engineType: EngineType;

  @Field(() => String, {
    description: EquipmentEngineRules.uomDescription,
    nullable: EquipmentEngineRules.uomNull,
  })
  @IsNotEmpty()
  @IsUUID()
  uom: Uom;
}
