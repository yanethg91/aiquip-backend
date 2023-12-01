import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEquipmentInput } from './create-equipment.input';
import { Field, InputType, Int, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsString,
  IsUUID,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import { EquipmentRules } from 'src/config/rules/equipment.rules';
import { Province } from 'src/ai-quip/province/entities/province.entity';
import { CurrentSituation } from 'src/ai-quip/current-situation/entities/current-situation.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { TechnicalState } from 'src/ai-quip/technical-state/entities/technical-state.entity';
import { LegalPerson } from 'src/ai-quip/legal-person/entities/legal-person.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';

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
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  noInventary?: number;

  @Field({
    description: 'Original',
    nullable: true,
  })
  @AutoMap()
  @ValidateIf((object, value) => value !== undefined || null)
  original?: boolean;

  @Field(() => String, {
    description: 'VIN',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.vinLength)
  @IsString()
  @ValidateIf((object, value) => value !== undefined || null)
  vin?: string;

  @Field(() => String, {
    description: 'Matricula',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.tuitionLength)
  @IsString()
  @ValidateIf((object, value) => value !== undefined || null)
  tuition?: string;

  @Field(() => String, {
    description: 'Numero de Serie',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.sNumberLength)
  @IsString()
  @ValidateIf((object, value) => value !== undefined || null)
  sNumber?: string;

  @Field(() => Int, {
    description: 'Parametro Fundamental',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  fundamental?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Parametro Fundamental',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomPF: Uom;

  @Field(() => Int, {
    description: 'Año de Fabricacion',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.yearLength)
  @ValidateIf((object, value) => value !== undefined || null)
  manofactureYear?: number;

  @Field(() => Int, {
    description: 'Año de Puesta en Marcha',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.yearLength)
  @ValidateIf((object, value) => value !== undefined || null)
  startUp?: number;

  @Field(() => Int, {
    description: 'Valor de adquisicion',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  adqValue?: number;

  @Field(() => Number, {
    description: 'Peso Neto',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  weigth?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomW: Uom;

  @Field(() => Int, {
    description: 'Vida Util',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.useLifeLength)
  @ValidateIf((object, value) => value !== undefined || null)
  useLife?: number;

  @Field(() => Number, {
    description: 'Precio',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  price?: number;

  @Field(() => Number, {
    description: 'Peso Gross',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  weigthG?: number;

  @Field(() => String, {
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  uomWG: Uom;

  @Field(() => String, {
    description: 'Observaciones',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.observationLength)
  @IsString()
  @ValidateIf((object, value) => value !== undefined || null)
  observation?: string;

  @Field(() => String, {
    description: 'Numero de Serie del Motor',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.sNumberELength)
  @IsString()
  @ValidateIf((object, value) => value !== undefined || null)
  sNumberE?: string;

  @Field(() => String, {
    description: 'Marca-Modelo del Motor',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.brandModelLength)
  @IsString()
  @ValidateIf((object, value) => value !== undefined || null)
  brandModelE?: string;

  @Field(() => Int, {
    description: 'Potencia',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.powerLength)
  @ValidateIf((object, value) => value !== undefined || null)
  power?: number;

  @Field(() => String, {
    description: 'Unidad de Medida de la Potencia del Motor',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  powerUom?: Uom;

  @Field(() => String, {
    description: 'Medida del Neumatico',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.extentLength)
  @ValidateIf((object, value) => value !== undefined || null)
  extent?: string;

  @Field(() => Int, {
    description: 'Rin',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.rinLength)
  @ValidateIf((object, value) => value !== undefined || null)
  rin?: number;

  @Field(() => Int, {
    description: 'Cantidad de Neumaticos',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.quantityLength)
  @ValidateIf((object, value) => value !== undefined || null)
  quantityT?: number;

  @Field(() => Int, {
    description: 'Voltaje de la Bateria',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  voltage?: number;

  @Field(() => Int, {
    description: 'Amperage de la Bateria',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @ValidateIf((object, value) => value !== undefined || null)
  amperage?: number;

  @Field(() => Int, {
    description: 'Cantidad de Baterias',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.quantityLength)
  @ValidateIf((object, value) => value !== undefined || null)
  quantityB?: number;

  @Field(() => String, {
    description: 'Classificador del Equipo',
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  classifier?: EquipmentClassifier;

  @Field(() => String, {
    description: 'Situacion Actual del Equipo',
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  currentSituation?: CurrentSituation;

  @Field(() => String, {
    description: 'Estado Tecnico del Equipo',
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  technicalState?: TechnicalState;

  @Field(() => String, {
    description: 'Provincia del Equipo',
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  province?: Province;

  @Field(() => String, {
    description: 'Entidad a la que pertenece el Equipo',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  @ValidateIf((object, value) => value !== undefined || null)
  legalPerson: LegalPerson;
}
