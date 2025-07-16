import { AutoMap } from '@automapper/classes';
import { Field, InputType, Int } from '@nestjs/graphql';
import { UomTypeRules } from '../../../config/rules/uom-type.rules';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';

@InputType()
export class CreateUomTypeInput {
  @Field(() => String, {
    nullable: UomTypeRules.defaultUomNullable,
    description: 'Base unit measurement',
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  defaultUom?: Uom;

  @Field(() => String, {
    description: 'UOM System name column',
    nullable: UomTypeRules.nameNullable,
  })
  @AutoMap()
  @MaxLength(UomTypeRules.nameLength)
  @IsString()
  @IsNotEmpty()
  name: string;

  @Field(() => String, {
    description: 'UOM System description column',
    nullable: UomTypeRules.descriptionNullable,
  })
  @AutoMap()
  @IsString()
  description: string;

  @Field(() => Int, {
    description: 'Dimension Length',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionLength?: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionMass?: number;

  @Field(() => Int, {
    description: 'Dimension Time',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionTime?: number;

  @Field(() => Int, {
    nullable: UomTypeRules.dimensionNullable,
    description: 'Dimension Electric Current',
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionElectricCurrent?: number;

  @Field(() => Int, {
    description: 'Dimension Thermodynamic Temperature',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionThermodynamicTemperature?: number;

  @Field(() => Int, {
    description: 'Dimension Amount Of Substance',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionAmountOfSubstance: number;

  @Field(() => Int, {
    description: 'Dimension Luminous Intensity',
    nullable: UomTypeRules.dimensionNullable,
    defaultValue: UomTypeRules.dimensionDefaultValue,
  })
  @AutoMap()
  @IsNumber()
  @ValidateIf((object, value) => value !== undefined || null)
  dimensionLuminousIntensity?: number;
}
