import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { BrandDto } from 'src/ai-quip/brand/dto/brand.dto';
import { CurrentSituationDto } from 'src/ai-quip/current-situation/dto/current-situation.dto';
import { EquipmentTypeDto } from 'src/ai-quip/equipment-type/dto/equipment-type.dto';
import { MachineryTypeDto } from 'src/ai-quip/machinery-type/dto/machinery-type.dto';
import { ModelDto } from 'src/ai-quip/model/dto/model.dto';
import { TechnicalStateDto } from 'src/ai-quip/technical-state/dto/technical-states.dto';

@ObjectType()
export class EquipmentDto {
  @Field(() => String, {
    description: 'Id del Equipo',
  })
  @AutoMap()
  id: string;

  @Field(() => Int, {
    description: 'Numero de Inventario',
  })
  @AutoMap()
  noInventary: number;

  @Field({
    description: 'Original',
  })
  @AutoMap()
  original: boolean;

  @Field(() => String, {
    description: 'VIN',
  })
  @AutoMap()
  vin: string;

  @Field(() => String, {
    description: 'Matricula',
  })
  @AutoMap()
  tuition: string;

  @Field(() => String, {
    description: 'Numero de Serie',
  })
  @AutoMap()
  sNumber: string;

  @Field(() => Int, {
    description: 'Parametro Fundamental',
  })
  @AutoMap()
  fundamental: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Parametro Fundamental',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomPF: UOMDto;

  @Field(() => Int, {
    description: 'Año de Fabricacion',
  })
  @AutoMap()
  manofactureYear: number;

  @Field(() => Int, {
    description: 'Año de Puesta en Marcha',
  })
  @AutoMap()
  startUp: number;

  @Field(() => Int, {
    description: 'Valor de adquisicion',
  })
  @AutoMap()
  adqValue: number;

  @Field(() => Number, {
    description: 'Peso Neto',
  })
  @AutoMap()
  weigth?: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Peso Neto',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomeW: UOMDto;

  @Field(() => Int, {
    description: 'Vida Util',
  })
  @AutoMap()
  useLife?: number;

  @Field(() => Number, {
    description: 'Precio',
  })
  @AutoMap()
  price?: number;

  @Field(() => Number, {
    description: 'Peso Gross',
  })
  @AutoMap()
  weigthG?: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida del Peso Neto',
  //   nullable: true,
  // })
  // @AutoMap()
  // uomWG: UOMDto;

  @Field(() => String, {
    description: 'Observaciones',
  })
  @AutoMap()
  observation: string;

  @Field(() => String, {
    description: 'Numero de Serie del Motor',
  })
  @AutoMap()
  sNumberE: string;

  @Field(() => String, {
    description: 'Marca-Modelo del Motor',
  })
  @AutoMap()
  brandModelE: string;

  @Field(() => Int, {
    description: 'Potencia',
  })
  @AutoMap()
  power: number;

  // @Field(() => UOMDto, {
  //   description: 'Unidad de Medida de la Potencia del Motor',
  //   nullable: true,
  // })
  // @AutoMap()
  // province: UOMDto;

  @Field(() => String, {
    description: 'Medida del Neumatico',
  })
  @AutoMap()
  extent: string;

  @Field(() => Int, {
    description: 'Rin',
  })
  @AutoMap()
  rin: number;

  @Field(() => Int, {
    description: 'Cantidad de Neumaticos',
  })
  @AutoMap()
  quantityT: number;

  @Field(() => Int, {
    description: 'Voltaje de la Bateria',
  })
  @AutoMap()
  voltage: number;

  @Field(() => Int, {
    description: 'Amperage de la Bateria',
  })
  @AutoMap()
  amperage: number;

  @Field(() => Int, {
    description: 'Cantidad de Baterias',
  })
  @AutoMap()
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

  @Field(() => BrandDto, { description: 'Marca del Equipo', nullable: true })
  @AutoMap()
  brand: BrandDto;

  @Field(() => ModelDto, { description: 'Modelo del Equipo', nullable: true })
  @AutoMap()
  model: ModelDto;

  @Field(() => EquipmentTypeDto, {
    description: 'Tipo del Equipo',
    nullable: true,
  })
  @AutoMap()
  type: EquipmentTypeDto;

  // @Field(() => CountryDto, { description: 'Pais del Equipo', nullable: true })
  // @AutoMap()
  // country: CountryDto;

  @Field(() => MachineryTypeDto, {
    description: 'Tipo de Maquinaria del Equipo',
    nullable: true,
  })
  @AutoMap()
  machinaryType: MachineryTypeDto;

  @Field(() => CurrentSituationDto, {
    description: 'Situacion Actual del Equipo',
    nullable: true,
  })
  @AutoMap()
  currentSituation: CurrentSituationDto;

  @Field(() => TechnicalStateDto, {
    description: 'Estado Tecnico del Equipo',
    nullable: true,
  })
  @AutoMap()
  technicalState: TechnicalStateDto;

  // @Field(() => ProvinceDto, {
  //   description: 'Provincia del Equipo',
  //   nullable: true,
  // })
  // @AutoMap()
  // province: ProvinceDto;
}
