import { AutoMap } from '@automapper/classes';
import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { CurrentSituation } from '../../../ai-quip/current-situation/entities/current-situation.entity';
import { EquipmentClassifier } from '../../../ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { Province } from '../../../ai-quip/province/entities/province.entity';
import { TechnicalState } from '../../../ai-quip/technical-state/entities/technical-state.entity';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';
import { EquipmentRules } from '../../../config/rules/equipment.rules';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { CreateEquipmentInput } from './create-equipment.input';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';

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
  @IsNotEmpty()
  noInventary: number;

  @Field(() => Number, {
    description: 'Precio',
    nullable: EquipmentRules.initialValueNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  initialValue: number;

  @Field({
    description: 'Original',
    nullable: EquipmentRules.originalNull,
  })
  @AutoMap()
  @IsNotEmpty()
  original: boolean;

  @Field(() => String, {
    description: 'VIN',
    nullable: EquipmentRules.vinNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.vinLength)
  @IsString()
  vin?: string;

  @Field(() => String, {
    description: 'Matricula',
    nullable: EquipmentRules.tuitionNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.tuitionLength)
  @IsString()
  @ValidateIf((data) => data.tuition != null)
  tuition?: string;

  @Field(() => String, {
    description: 'Numero de Serie',
    nullable: EquipmentRules.sNumberNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.sNumberLength)
  @IsString()
  @ValidateIf((data) => data.sNumber != null)
  sNumber?: string;

  @Field(() => Int, {
    description: 'Parametro Fundamental',
    nullable: EquipmentRules.fundamentalNull,
  })
  @AutoMap()
  @IsNotEmpty()
  fundamental: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Parametro Fundamental',
    nullable: true,
  })
  @AutoMap()
  uomPF: Uom;

  @Field(() => Int, {
    description: 'Año de Fabricacion',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  @IsNotEmpty()
  manofactureYear: number;

  @Field(() => Int, {
    description: 'Año de Puesta en Marcha',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  @IsNotEmpty()
  startUp: number;

  @Field(() => Int, {
    description: 'Valor de adquisicion',
    nullable: EquipmentRules.valueNull,
  })
  @AutoMap()
  @IsNotEmpty()
  adqValue: number;

  @Field(() => Number, {
    description: 'Peso Neto',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  weigth?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((data) => data.weigth != null)
  uomW?: Uom;

  @Field(() => Number, {
    description: 'Peso Bruto',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  weigthG?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Peso Bruto',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((data) => data.weigthG != null)
  uomWG?: Uom;

  @Field(() => Int, {
    description: 'Vida Util',
    nullable: EquipmentRules.useLifeNull,
  })
  @AutoMap()
  useLife?: number;

  @Field(() => Number, {
    description: 'Precio',
    nullable: EquipmentRules.priceNull,
  })
  @AutoMap()
  price?: number;

  @Field(() => String, {
    description: 'Observaciones',
    nullable: EquipmentRules.observationNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.observationLength)
  @IsNotEmpty()
  @IsString()
  @ValidateIf((data) => data.observation != '')
  observation?: string;

  @Field(() => Number, {
    description: 'Capacidad del tanque',
    nullable: EquipmentRules.tankCapacityNull,
  })
  @AutoMap()
  @IsNumber()
  tankCapacity?: number;

  //Bajas
  //isDecommissioned
  @Field(() => Boolean, {
    description: EquipmentRules.isDecommissionedDescription,
    nullable: EquipmentRules.isDecommissionedNull,
  })
  @AutoMap()
  isDecommissioned?: boolean; //para saber si el equipo es baja o no

  //downgradeDate
  @Field(() => String, {
    description: EquipmentRules.downgradeDateDescription,
    nullable: EquipmentRules.downgradeDateNull,
  })
  @AutoMap()
  downgradeDate: string; //fecha en que fue dado en baja

  //downgradeType
  @Field(() => String, {
    description: EquipmentRules.downgradeTypeDescription,
    nullable: EquipmentRules.downgradeTypeNull,
  })
  @AutoMap()
  downgradeType: string; //tipo de baja que se le dió

  //Realations
  @Field(() => String, {
    description: 'Clasificador del Equipo',
    nullable: EquipmentRules.classifierNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  classifier: EquipmentClassifier;

  @Field(() => String, {
    description: 'Situacion Actual del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  currentSituation: CurrentSituation;

  @Field(() => String, {
    description: 'Estado Tecnico del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  technicalState: TechnicalState;

  @Field(() => String, {
    description: 'Provincia del Equipo',
    nullable: EquipmentRules.provinceNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  province: Province;

  @Field(() => String, {
    description: 'Entidad a la que pertenece',
    nullable: EquipmentRules.legalpersonNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  legalPerson: LegalPerson;

  @Field(() => [String], { nullable: true })
  @IsOptional()
  @AutoMap()
  documentIds?: string[];
}
