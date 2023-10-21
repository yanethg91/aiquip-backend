import { AutoMap } from '@automapper/classes';
import { Field, Float, InputType } from '@nestjs/graphql';
import { Uom } from '../entities/uom.entity';
import { UomSystem } from 'src/ms-unidades-de-medida/uom-system/entities/uom-system.entity';
import { UomType } from 'src/ms-unidades-de-medida/uom-type/entities/uom-type.entity';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  ValidateIf,
} from 'class-validator';
import { UomRules } from '../../../config/rules/uom.rules';

@InputType()
export class CreateUomInput {
  @Field(() => String, { nullable: UomRules.uomTypeNullable })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  uomType: UomType;

  @Field(() => String, { nullable: UomRules.uomSystemNullable })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  uomSystem: UomSystem;

  @Field(() => String, {
    description: 'UOM name column',
    nullable: UomRules.nameNullable,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field(() => String, {
    description: 'UOM symbol column',
    nullable: UomRules.symbolNullable,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  symbol: string;

  @Field(() => String, {
    description: 'UOM description',
    nullable: UomRules.descriptionNullable,
  })
  @AutoMap()
  @IsString()
  description: string;

  @Field(() => String, {
    nullable: UomRules.uomLengthNullable,
    description: 'uom_length',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomLength?: Uom;

  @Field(() => String, {
    nullable: UomRules.uomMassNullable,
    description: 'uom_mass',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomMass?: Uom;

  @Field(() => String, {
    nullable: UomRules.uomTimeNullable,
    description: 'uom_time',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomTime?: Uom;

  @Field(() => String, {
    nullable: UomRules.uomElectricCurrentNullable,
    description: 'uom_electric_current',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomElectricCurrent?: Uom;

  @Field(() => String, {
    nullable: UomRules.uomThermodynamicTemperatureNullable,
    description: 'uom_thermodinamic_temperature',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomThermodynamicTemperature?: Uom;

  @Field(() => String, {
    nullable: UomRules.uomAmountOfSubstanceNullable,
    description: 'uom_amount_of_sustance',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomAmountOfSubstance?: Uom;

  @Field(() => String, {
    nullable: UomRules.uomLuminousIntensityNullable,
    description: 'uom_luminouse_intensity',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomLuminousIntensity?: Uom;

  @Field(() => Float, {
    description: 'factor_from_base',
    defaultValue: UomRules.factorFromBaseDefaultValue,
    nullable: UomRules.factorFromBaseNullable,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  factorFromBase?: number;

  @Field(() => Float, {
    description: 'Constant from base',
    defaultValue: UomRules.constantFromBaseDefaultValue,
    nullable: UomRules.constantFromBaseNullable,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  constantFromBase?: number;

  @Field(() => Float, {
    description: 'Factor to base',
    defaultValue: UomRules.factorToBaseDefaultValue,
    nullable: UomRules.factorToBaseNullable,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  factorToBase?: number;

  @Field(() => Float, {
    description: 'Constant to base',
    defaultValue: UomRules.constantToBaseDefaultValue,
    nullable: UomRules.constantToBaseBaseNullable,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  constantToBase?: number;
}
