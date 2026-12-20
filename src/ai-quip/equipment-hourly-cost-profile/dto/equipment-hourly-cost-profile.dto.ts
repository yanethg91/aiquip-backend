import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { EquipmentHourlyCostProfilePartidaDto } from './equipment-hourly-cost-profile-partida.dto';

@ObjectType()
export class EquipmentHourlyCostProfileDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'EquipmentHourlyCostProfile id',
    ),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Código único del perfil', nullable: false })
  @AutoMap()
  code: string;

  @Field({ description: 'Nombre descriptivo del perfil', nullable: false })
  @AutoMap()
  name: string;

  @Field({ description: 'Tipo de equipo o maquinaria', nullable: false })
  @AutoMap()
  equipmentType: string;

  @Field(() => Number, {
    description: 'Horas anuales de trabajo estimadas',
    nullable: false,
  })
  @AutoMap()
  annualHours: number;

  @Field(() => Number, {
    description: 'Costo de mano de obra por hora',
    nullable: false,
  })
  @AutoMap()
  laborCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de cargas sociales por hora',
    nullable: false,
  })
  @AutoMap()
  socialChargeCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de impuestos por hora',
    nullable: false,
  })
  @AutoMap()
  taxCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de reparaciones por hora',
    nullable: false,
  })
  @AutoMap()
  repairCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de combustible por hora',
    nullable: false,
  })
  @AutoMap()
  fuelCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de aceite por hora',
    nullable: false,
  })
  @AutoMap()
  oilCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de grasa por hora',
    nullable: false,
  })
  @AutoMap()
  greaseCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de depreciación por hora',
    nullable: false,
  })
  @AutoMap()
  depreciationCostPerHour: number;

  @Field(() => Number, {
    description: 'Costo de capital por hora',
    nullable: false,
  })
  @AutoMap()
  capitalCostPerHour: number;

  @Field(() => Number, { description: 'Utilidad por hora', nullable: false })
  @AutoMap()
  profitPerHour: number;

  @Field(() => Number, {
    description: 'Tarifa horaria total calculada',
    nullable: false,
  })
  @AutoMap()
  totalHourlyRate: number;

  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Field({ description: 'Indica si el perfil está activo', nullable: false })
  @AutoMap()
  isActive: boolean;

  @Field(() => [EquipmentHourlyCostProfilePartidaDto], {
    nullable: true,
    description: 'Partidas de cálculo PRECONS II (21 partidas)',
  })
  @AutoMap()
  partidas?: EquipmentHourlyCostProfilePartidaDto[];
}
