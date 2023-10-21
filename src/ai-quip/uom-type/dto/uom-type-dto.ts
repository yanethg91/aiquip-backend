import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/common/util/messages/general.messages';
import { Uom } from 'src/ms-unidades-de-medida/uom/entities/uom.entity';

@ObjectType()
export class UomTypeDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('UomType id'),
  })
  @AutoMap()
  id: string;

  @Field(() => String, {
    nullable: true,
    description: 'Base unit measurement',
  })
  @AutoMap()
  defaultUom: Uom;

  @Field(() => String, {
    description: 'UOM System name column',
    nullable: false,
  })
  @AutoMap()
  name: string;

  @Field(() => String, {
    description: 'UOM System description column',
    nullable: true,
  })
  @AutoMap()
  description: string;

  @Field(() => Int, {
    description: 'Dimension Length',
    nullable: true,
    defaultValue: 0,
  })
  @AutoMap()
  dimensionLength: number;

  @Field(() => Int, {
    description: 'Dimension Mass',
    nullable: true,
    defaultValue: 0,
  })
  @AutoMap()
  dimensionMass: number;

  @Field(() => Int, {
    description: 'Dimension Time',
    nullable: true,
    defaultValue: 0,
  })
  @AutoMap()
  dimensionTime: number;

  @Field(() => Int, {
    nullable: true,
    description: 'Dimension Electric Current',
    defaultValue: 0,
  })
  @AutoMap()
  dimensionElectricCurrent: number;

  @Field(() => Int, {
    description: 'Dimension Thermodinamic Temperature',
    nullable: true,
    defaultValue: 0,
  })
  @AutoMap()
  dimensionThermodynamicTemperature: number;

  @Field(() => Int, {
    description: 'Dimension Amount Of Sustance',
    nullable: true,
    defaultValue: 0,
  })
  @AutoMap()
  dimensionAmountOfSubstance: number;

  @Field(() => Int, {
    description: 'Dimension Luminous Intensity',
    nullable: true,
    defaultValue: 0,
  })
  @AutoMap()
  dimensionLuminousIntensity: number;

  @Field(() => [Uom], { nullable: true })
  @AutoMap()
  uuom: Uom[];
}
