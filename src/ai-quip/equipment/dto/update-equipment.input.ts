import { AutoMap } from '@automapper/classes';
import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';
import { CurrentSituation } from 'src/ai-quip/current-situation/entities/current-situation.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { Province } from 'src/ai-quip/province/entities/province.entity';
import { TechnicalState } from 'src/ai-quip/technical-state/entities/technical-state.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';
import { EquipmentRules } from 'src/config/rules/equipment.rules';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEquipmentInput } from './create-equipment.input';

@InputType()
export class UpdateEquipmentInput extends PartialType(CreateEquipmentInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Documento del mincon id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => Int, {
    description: 'Numero de Inventario',
    nullable: EquipmentRules.noInventaryNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  noInventary?: number;

  @Field({
    description: 'Original',
    nullable: EquipmentRules.originalNull,
  })
  @AutoMap()
  @IsNotEmpty()
  original?: boolean;

  @Field(() => String, {
    description: 'VIN',
    nullable: EquipmentRules.vinNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.vinLength)
  @IsNotEmpty()
  @IsString()
  vin?: string;

  @Field(() => String, {
    description: 'Matricula',
    nullable: EquipmentRules.tuitionNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.tuitionLength)
  @IsNotEmpty()
  @IsString()
  tuition?: string;

  @Field(() => String, {
    description: 'Numero de Serie',
    nullable: EquipmentRules.sNumberNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.sNumberLength)
  @IsNotEmpty()
  @IsString()
  sNumber?: string;

  @Field(() => Int, {
    description: 'Parametro Fundamental',
    nullable: EquipmentRules.fundamentalNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  fundamental?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Parametro Fundamental',
    nullable: true,
  })
  @AutoMap()
  uomPF?: Uom;

  @Field(() => Int, {
    description: 'Año de Fabricacion',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.yearLength)
  @IsNotEmpty()
  manofactureYear?: number;

  @Field(() => Int, {
    description: 'Año de Puesta en Marcha',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.yearLength)
  @IsNotEmpty()
  startUp?: number;

  @Field(() => Int, {
    description: 'Valor de adquisicion',
    nullable: EquipmentRules.valueNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  adqValue?: number;

  @Field(() => Number, {
    description: 'Peso Neto',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  weigth?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  uomW?: Uom;

  @Field(() => Int, {
    description: 'Vida Util',
    nullable: EquipmentRules.useLifeNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.useLifeLength)
  useLife?: number;

  @Field(() => Number, {
    description: 'Precio',
    nullable: EquipmentRules.priceNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  price?: number;

  @Field(() => Number, {
    description: 'Peso Gross',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  weigthG?: number;

  @Field(() => String, {
    description: 'Observaciones',
    nullable: EquipmentRules.observationNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.observationLength)
  @IsNotEmpty()
  @IsString()
  observation?: string;

  @Field(() => String, {
    description: 'Clasificador del Equipo',
    nullable: EquipmentRules.classifierNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  classifier?: EquipmentClassifier;

  @Field(() => String, {
    description: 'Situacion Actual del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  currentSituation?: CurrentSituation;

  @Field(() => String, {
    description: 'Estado Tecnico del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  technicalState?: TechnicalState;

  @Field(() => String, {
    description: 'Provincia del Equipo',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  province?: Province;
}
