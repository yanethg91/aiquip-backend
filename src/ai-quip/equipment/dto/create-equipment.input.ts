import { AutoMap } from '@automapper/classes';
import { InputType, Int, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID, MaxLength } from 'class-validator';
import { EquipmentRules } from 'src/config/rules/equipment.rules';
import { BrandDto } from 'src/ai-quip/brand/dto/brand.dto';
import { CurrentSituationDto } from 'src/ai-quip/current-situation/dto/current-situation.dto';
import { EquipmentTypeDto } from 'src/ai-quip/equipment-type/dto/equipment-type.dto';
import { MachineryTypeDto } from 'src/ai-quip/machinery-type/dto/machinery-type.dto';
import { ModelDto } from 'src/ai-quip/model/dto/model.dto';
import { TechnicalStateDto } from 'src/ai-quip/technical-state/dto/technical-states.dto';

@InputType()
export class CreateEquipmentInput {
  @Field(() => Int, {
    description: 'Numero de Inventario',
    nullable: EquipmentRules.noInventaryNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  noInventary: number;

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
  @IsNotEmpty()
  @IsString()
  vin: string;

  @Field(() => String, {
    description: 'Matricula',
    nullable: EquipmentRules.tuitionNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.tuitionLength)
  @IsNotEmpty()
  @IsString()
  tuition: string;

  @Field(() => String, {
    description: 'Numero de Serie',
    nullable: EquipmentRules.sNumberNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.sNumberLength)
  @IsNotEmpty()
  @IsString()
  sNumber: string;

  @Field(() => Int, {
    description: 'Parametro Fundamental',
    nullable: EquipmentRules.fundamentalNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  fundamental: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Parametro Fundamental',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomPF: UOMDto;

  @Field(() => Int, {
    description: 'Año de Fabricacion',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.yearLength)
  @IsNotEmpty()
  manofactureYear: number;

  @Field(() => Int, {
    description: 'Año de Puesta en Marcha',
    nullable: EquipmentRules.yearNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.yearLength)
  @IsNotEmpty()
  startUp: number;

  @Field(() => Int, {
    description: 'Valor de adquisicion',
    nullable: EquipmentRules.valueNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  adqValue: number;

  @Field(() => Number, {
    description: 'Peso Neto',
    nullable: EquipmentRules.weigthNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  weigth?: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Peso Neto',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomeW: UOMDto;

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

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Peso Neto',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomWG: UOMDto;

  @Field(() => String, {
    description: 'Observaciones',
    nullable: EquipmentRules.observationNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.observationLength)
  @IsNotEmpty()
  @IsString()
  observation: string;

  @Field(() => String, {
    description: 'Numero de Serie del Motor',
    nullable: EquipmentRules.sNumberENull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.sNumberELength)
  @IsNotEmpty()
  @IsString()
  sNumberE: string;

  @Field(() => String, {
    description: 'Marca-Modelo del Motor',
    nullable: EquipmentRules.brandModelNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.brandModelLength)
  @IsNotEmpty()
  @IsString()
  brandModelE: string;

  @Field(() => Int, {
    description: 'Potencia',
    nullable: EquipmentRules.powerNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.powerLength)
  @IsNotEmpty()
  power: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida de la Potencia del Motor',
  //   nullable: true,
  // })
  // @AutoMap()
  // province: UOMDto;

  @Field(() => String, {
    description: 'Medida del Neumatico',
    nullable: EquipmentRules.extentNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.extentLength)
  @IsNotEmpty()
  extent: string;

  @Field(() => Int, {
    description: 'Rin',
    nullable: EquipmentRules.rinNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.rinLength)
  @IsNotEmpty()
  rin: number;

  @Field(() => Int, {
    description: 'Cantidad de Neumaticos',
    nullable: EquipmentRules.quantityNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.quantityLength)
  @IsNotEmpty()
  quantityT: number;

  @Field(() => Int, {
    description: 'Voltaje de la Bateria',
    nullable: EquipmentRules.voltageNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  voltage: number;

  @Field(() => Int, {
    description: 'Amperage de la Bateria',
    nullable: EquipmentRules.amperageNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.numberLength)
  @IsNotEmpty()
  amperage: number;

  @Field(() => Int, {
    description: 'Cantidad de Baterias',
    nullable: EquipmentRules.quantityNull,
  })
  @AutoMap()
  @MaxLength(EquipmentRules.quantityLength)
  @IsNotEmpty()
  quantityB: number;

  //   @Field(() => String, {
  //     description: 'Codigo del Equipo',
  //   })
  //   @AutoMap()
  //   code: string;

  //   @Field(() => EquipmentClassifier, {
  //     description: 'Clasificacion del Equipo',
  //     nullable: true,
  //   })
  //   @AutoMap()
  //   equipmentClass?: EquipmentClassifier;

  @Field(() => String, {
    description: 'Marca del Equipo',
    nullable: EquipmentRules.brandNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  brand: BrandDto;

  @Field(() => String, {
    description: 'Modelo del Equipo',
    nullable: EquipmentRules.modelNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  model: ModelDto;

  @Field(() => String, {
    description: 'Tipo del Equipo',
    nullable: EquipmentRules.brandNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  type: EquipmentTypeDto;

  // @Field(() => String, { description: 'Pais del Equipo', nullable: true })
  // @AutoMap()
  // country: CountryDto;

  @Field(() => String, {
    description: 'Tipo de Maquinaria del Equipo',
    nullable: EquipmentRules.machinaryTypeNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  machinaryType: MachineryTypeDto;

  @Field(() => String, {
    description: 'Situacion Actual del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  currentSituation: CurrentSituationDto;

  @Field(() => String, {
    description: 'Estado Tecnico del Equipo',
    nullable: EquipmentRules.currentNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  technicalState: TechnicalStateDto;

  // @Field(() => ProvinceDto, {
  //   description: 'Provincia del Equipo',
  //   nullable: true,
  // })
  // @AutoMap()
  // province: ProvinceDto;
}
