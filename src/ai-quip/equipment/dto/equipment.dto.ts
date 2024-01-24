import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CurrentSituationDto } from 'src/ai-quip/current-situation/dto/current-situation.dto';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { LegalPerson } from 'src/ai-quip/legal-person/entities/legal-person.entity';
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

  @Field({
    description: 'Unidad de Medida del Peso Bruto',
    nullable: true,
  })
  @AutoMap()
  uomWG: Uom;

  @Field(() => String, {
    description: 'Observaciones',
  })
  @AutoMap()
  observation: string;

  @Field(() => String, {
    description: 'Numero de Serie del Motor',
  })
  @AutoMap()
  sNumberE?: string;

  @Field(() => String, {
    description: 'Marca-Modelo del Motor',
  })
  @AutoMap()
  brandModelE?: string;

  @Field(() => Int, {
    description: 'Potencia',
  })
  @AutoMap()
  power?: number;

  @Field({
    description: 'Unidad de Medida de la Potencia del Motor',
    nullable: true,
  })
  @AutoMap()
  powerUom?: Uom;

  @Field(() => String, {
    description: 'Medida del Neumatico',
  })
  @AutoMap()
  extent?: string;

  @Field(() => Int, {
    description: 'Rin',
  })
  @AutoMap()
  rin?: number;

  @Field(() => Int, {
    description: 'Cantidad de Neumaticos',
  })
  @AutoMap()
  quantityT?: number;

  @Field(() => Int, {
    description: 'Voltaje de la Bateria',
  })
  @AutoMap()
  voltage?: number;

  @Field(() => Int, {
    description: 'Amperage de la Bateria',
  })
  @AutoMap()
  amperage?: number;

  @Field(() => Int, {
    description: 'Cantidad de Baterias',
  })
  @AutoMap()
  quantityB?: number;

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

  @Field({
    description: 'Entidad a la que pertenece el Equipo',
    nullable: false,
  })
  @AutoMap()
  legalPerson: LegalPerson;
}
