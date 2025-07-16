import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { EngineTypeDto } from '../../../../ai-quip/engine-type/dto/engine-type.dto';
import { Uom } from '../../../../ai-quip/uom/entities/uom.entity';
import { EquipmentEngineRules } from '../../../../config/rules/equipment-engine.rules';

@ObjectType()
export class EquipmentEngineDto {
  @Field(() => String, {
    description: EquipmentEngineRules.serialNumberDescription,
  })
  @AutoMap()
  serialNumber: string;

  @Field(() => String, {
    description: EquipmentEngineRules.brandModelDescription,
  })
  brandModel: string;

  @Field(() => Int, {
    description: EquipmentEngineRules.powerDescription,
  })
  @AutoMap()
  power: number;

  // FK

  //   @Field(() => String, {
  //     description: EquipmentEngineRules.engineTypeDescription,
  //   })
  //   @AutoMap()
  //   engineType: EngineType;

  @Field(() => String, {
    description: EquipmentEngineRules.uomDescription,
  })
  @AutoMap()
  uom: Uom;

  @Field(() => EngineTypeDto, {
    description: EquipmentEngineRules.engineTypeDescription,
  })
  @AutoMap()
  engineType: EngineTypeDto;
}
