import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/common/util/messages/general.messages';
import { Uom } from '../entities/uom.entity';
import { UomSystem } from 'src/ms-unidades-de-medida/uom-system/entities/uom-system.entity';
import { UomType } from 'src/ms-unidades-de-medida/uom-type/entities/uom-type.entity';

@ObjectType()
export class UomDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Uom id'),
  })
  @AutoMap()
  id: string;

  @Field(() => UomType, { nullable: false })
  @AutoMap()
  uomType: UomType;

  @Field(() => UomSystem, { nullable: false })
  @AutoMap()
  uomSystem: UomSystem;

  @Field(() => String, { description: 'UOM name column' })
  @AutoMap()
  name: string;

  @Field(() => String, { description: 'UOM symbol column' })
  @AutoMap()
  symbol: string;

  @Field(() => String, { description: 'UOM description' })
  @AutoMap()
  description: string;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_length',
  })
  @AutoMap()
  uomLength: Uom;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_mass',
  })
  @AutoMap()
  uomMass?: Uom;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_time',
  })
  @AutoMap()
  uomTime: Uom;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_electric_current',
  })
  @AutoMap()
  uomElectricCurrent: Uom;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_thermodinamic_temperature',
  })
  @AutoMap()
  uomThermodynamicTemperature: Uom;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_amount_of_sustance',
  })
  @AutoMap()
  uomAmountOfSubstance: Uom;

  @Field(() => Uom, {
    nullable: true,
    description: 'uom_luminouse_intensity',
  })
  @AutoMap()
  uomLuminousIntensity: Uom;

  @Field(() => Float, {
    description: 'factor_from_base',
    defaultValue: 1,
    nullable: true,
  })
  @AutoMap()
  factorFromBase: number;

  @Field(() => Float, {
    description: 'Constant from base',
    defaultValue: 0,
    nullable: true,
  })
  @AutoMap()
  constantFromBase: number;

  @Field(() => Float, {
    description: 'Factor to base',
    defaultValue: 1,
    nullable: true,
  })
  @AutoMap()
  factorToBase: number;

  @Field(() => Float, {
    description: 'Constant to base',
    defaultValue: 0,
    nullable: true,
  })
  @AutoMap()
  constantToBase: number;
}
