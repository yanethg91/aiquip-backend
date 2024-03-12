import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CurrentSituationDto } from 'src/ai-quip/current-situation/dto/current-situation.dto';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { Province } from 'src/ai-quip/province/entities/province.entity';
import { TechnicalState } from 'src/ai-quip/technical-state/entities/technical-state.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';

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
  tuition?: string;

  @Field(() => String, {
    description: 'Numero de Serie',
  })
  @AutoMap()
  sNumber?: string;

  @Field(() => Int, {
    description: 'Parametro Fundamental',
  })
  @AutoMap()
  fundamental: number;

  @Field({
    description: 'Unidad de Medida del Parametro Fundamental',
    nullable: true,
  })
  @AutoMap()
  uomPF: Uom;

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

  @Field({
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  uomW: Uom;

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

  @Field(() => Province, {
    description: 'Provincia del Equipo',
  })
  @AutoMap()
  province: Province;

  @Field(() => Number, {
    description: 'Peso Bruto',
  })
  @AutoMap()
  weigthG?: number;

  @Field(() => String, {
    description: 'Observaciones',
  })
  @AutoMap()
  observation: string;

  @Field({
    description: 'Clasificacion del Equipo',
    nullable: false,
  })
  @AutoMap()
  classifier: EquipmentClassifier;

  @Field({
    description: 'Situacion Actual del Equipo',
    nullable: false,
  })
  @AutoMap()
  currentSituation: CurrentSituationDto;

  @Field({
    description: 'Estado Tecnico del Equipo',
    nullable: false,
  })
  @AutoMap()
  technicalState: TechnicalState;
}
