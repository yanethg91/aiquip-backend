import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CurrentSituationDto } from 'src/ai-quip/current-situation/dto/current-situation.dto';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';
import { EquipmentBattery } from 'src/ai-quip/equipment-content/equipment-battery/entities/equipment-battery.entity';
import { EquipmentEngine } from 'src/ai-quip/equipment-content/equipment-engine/entities/equipment-engine.entity';
import { EquipmentWheel } from 'src/ai-quip/equipment-content/equipment-wheel/entities/equipment-wheel.entity';
import { Province } from 'src/ai-quip/province/entities/province.entity';
import { TechnicalState } from 'src/ai-quip/technical-state/entities/technical-state.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';
import { EquipmentRules } from 'src/config/rules/equipment.rules';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { Depreciation } from '../../depreciation/entities/depreciation.entity';
import { RequestsForTechnicalDowngrades } from '../../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';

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
  vin?: string;

  @Field(() => String, {
    description: 'Matricula',
    nullable: true,
  })
  @AutoMap()
  tuition?: string;

  @Field(() => String, {
    description: 'Numero de Serie',
    nullable: true,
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

  @Field(() => Number, {
    description: 'Precio',
    nullable: EquipmentRules.initialValueNull,
  })
  @AutoMap()
  initialValue: number;

  @Field(() => Int, {
    description: 'Valor de adquisicion',
  })
  @AutoMap()
  adqValue: number;

  @Field(() => Number, {
    description: 'Peso Neto',
    nullable: true,
  })
  @AutoMap()
  weigth?: number;

  @Field({
    description: 'Unidad de Medida del Peso Neto',
    nullable: true,
  })
  @AutoMap()
  uomW?: Uom;

  @Field(() => Int, {
    description: 'Vida Util',
    nullable: EquipmentRules.useLifeNull,
  })
  @AutoMap()
  useLife?: number;

  @Field(() => Number, {
    description: 'Precio',
    nullable: true,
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
    nullable: true,
  })
  @AutoMap()
  weigthG?: number;

  @Field({
    description: 'Unidad de Medida del Peso Bruto',
    nullable: true,
  })
  @AutoMap()
  uomWG?: Uom;

  @Field(() => String, {
    description: 'Observaciones',
  })
  @AutoMap()
  observation?: string;

  @Field(() => String, {
    description: 'Capacidad del tanque',
  })
  @AutoMap()
  tankCapacity?: number;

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

  @Field(() => [EquipmentBattery], {
    description: 'Equipment Batteries',
  })
  @AutoMap()
  equipmentBattery: EquipmentBattery[];

  @Field(() => [EquipmentEngine], {
    description: 'Equipment Engine',
  })
  @AutoMap()
  equipmentEngine: EquipmentEngine[];

  @Field(() => [EquipmentWheel], {
    description: 'Equipment Wheel',
  })
  @AutoMap()
  equipmentWheel: EquipmentWheel[];

  @Field({
    description: 'Legal Person',
    nullable: true,
  })
  @AutoMap()
  legalPerson: LegalPerson;

  @Field(() => [Depreciation], {
    description: 'Depreciación',
  })
  @AutoMap()
  depreciation?: Depreciation[];

  @Field({
    description:
      'El equipo se bloquea automáticamente cuando el valor residual de su depreciación llega a 0. Para desbloquearlo hay que reinsertar nuevamente el valor contable en su depreciación.',
    nullable: true,
  })
  @AutoMap()
  isBlocked: boolean;

  //RequestForTechnicalDowngrade
  @Field(() => RequestsForTechnicalDowngrades, {
    description: 'Baja técnica asociada al equipo',
    nullable: true,
  })
  @AutoMap()
  technicalDowngradeRequest?: RequestsForTechnicalDowngrades;

  //RequestForTransferDowngrade
  @Field(() => RequestsForTransfersDowngrades, {
    description: 'Baja por traslado asociada al equipo',
    nullable: true,
  })
  @AutoMap()
  transferDowngradeRequest?: RequestsForTransfersDowngrades;
}
