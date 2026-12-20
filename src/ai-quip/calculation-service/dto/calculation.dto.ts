import {
  Field,
  InputType,
  Int,
  Float,
  ObjectType,
  ID,
  registerEnumType,
} from '@nestjs/graphql';
import {
  IsOptional,
  IsNumber,
  IsString,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';

export enum PartidaOrigenEnum {
  AUTO = 'AUTO',
  MANUAL = 'MANUAL',
  CALC = 'CALC',
  MIX = 'MIX',
}

registerEnumType(PartidaOrigenEnum, {
  name: 'PartidaOrigen',
  description: 'Origen del valor de la partida: AUTO, MANUAL, CALC, MIX',
});

@InputType()
export class ManualOverrideInput {
  @Field(() => Int, { description: 'Número de partida 1-21' })
  @IsNumber()
  partidaNumero: number;

  @Field(() => Float, {
    description: 'Valor dato 1 (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  valorDato1?: number;

  @Field(() => Float, {
    description: 'Valor dato 2 (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  valorDato2?: number;
}

@InputType()
export class HourlyRateCalculationInput {
  @Field(() => ID, { description: 'ID del equipo para buscar nomencladores' })
  @IsString()
  equipmentId: string;

  @Field(() => String, { description: 'Período (ej: 2026-S1)', nullable: true })
  @IsOptional()
  @IsString()
  period?: string;

  @Field(() => Float, {
    description: 'Costo de mano de obra por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  laborCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de mano de obra (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  laborCostRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de cargas sociales por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  socialChargeCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de cargas sociales (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  socialChargeRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de impuestos por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  taxCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de impuestos (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  taxRuleId?: string;

  @Field(() => Float, {
    description: 'Coeficiente de reparación',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  repairCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de reparación (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  repairRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de combustible por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  fuelCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de combustible (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  fuelCostRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de aceite por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  oilCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de aceite (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  oilCostRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de grasa por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  greaseCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de grasa (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  greaseCostRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de depreciación por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  depreciationCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de depreciación (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  depreciationRuleId?: string;

  @Field(() => Float, {
    description: 'Costo de capital por hora',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  capitalCostPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de capital (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  capitalCostRuleId?: string;

  @Field(() => Float, { description: 'Utilidad por hora', nullable: true })
  @IsOptional()
  @IsNumber()
  profitPerHour?: number;

  @Field(() => String, {
    description: 'ID de la regla de utilidad (opcional)',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  profitRuleId?: string;

  @Field(() => Int, { description: 'Horas anuales de trabajo' })
  @IsNumber()
  annualHours: number;

  @Field(() => Float, {
    description: 'Valor del equipo para cálculo de capital',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  equipmentValue?: number;

  @Field(() => Float, {
    description: 'Factor de disponibilidad (0-1)',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  availabilityFactor?: number;

  @Field(() => Float, {
    description: 'Factor de utilización (0-1)',
    nullable: true,
  })
  @IsOptional()
  @IsNumber()
  utilizationFactor?: number;

  @Field(() => [ManualOverrideInput], {
    description: 'Sobrescrituras manuales por partida',
    nullable: true,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ManualOverrideInput)
  manualOverrides?: ManualOverrideInput[];
}

@ObjectType()
export class HourlyRateCalculationDetail {
  @Field(() => String)
  concept: string;

  @Field(() => Float)
  value: number;

  @Field(() => String)
  formula: string;
}

@ObjectType()
export class NomencladorRange {
  @Field(() => Float)
  minPower: number;

  @Field(() => Float)
  maxPower: number;

  @Field(() => Float)
  consumptionPerHour: number;

  @Field(() => Float, { nullable: true })
  pricePerUnit?: number;

  @Field(() => String, { nullable: true })
  uom?: string;
}

@ObjectType()
export class NomencladorRef {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  nombre: string;

  @Field(() => String)
  tipo: string; // 'fuel' | 'lubricant' | 'grease'

  @Field(() => Float)
  consumoHora: number;

  @Field(() => Float)
  precioUnitario: number;

  @Field(() => String)
  unidadMedida: string;

  @Field(() => String, { nullable: true })
  equipmentType?: string;

  @Field(() => [NomencladorRange], { nullable: true })
  ranges?: NomencladorRange[];
}

@ObjectType()
export class PartidaCalculationResult {
  @Field(() => Int)
  grupo: number;

  @Field(() => Int)
  numero: number;

  @Field(() => String)
  nombre: string;

  @Field(() => String)
  formula: string;

  @Field(() => PartidaOrigenEnum)
  origen: PartidaOrigenEnum;

  @Field(() => Float, { nullable: true })
  valorDato1?: number;

  @Field(() => Float, { nullable: true })
  valorDato2?: number;

  @Field(() => Float)
  importeHora: number;

  @Field(() => Boolean)
  editable: boolean;

  @Field(() => NomencladorRef, { nullable: true })
  nomencladorRef?: NomencladorRef;
}

@ObjectType()
export class SubtotalesType {
  @Field(() => Float)
  posesion: number;

  @Field(() => Float)
  operacion: number;

  @Field(() => Float)
  mantenimiento: number;

  @Field(() => Float)
  especial: number;

  @Field(() => Float)
  manoDeObra: number;

  @Field(() => Float)
  costoDirecto: number;

  @Field(() => Float)
  gastosIndirectos: number;

  @Field(() => Float)
  utilidad: number;

  @Field(() => Float)
  costoParada: number;
}

@ObjectType()
export class HourlyRateCalculationResult {
  @Field(() => Float)
  laborCostPerHour: number;

  @Field(() => Float)
  socialChargeCostPerHour: number;

  @Field(() => Float)
  taxCostPerHour: number;

  @Field(() => Float)
  repairCostPerHour: number;

  @Field(() => Float)
  fuelCostPerHour: number;

  @Field(() => Float)
  oilCostPerHour: number;

  @Field(() => Float)
  greaseCostPerHour: number;

  @Field(() => Float)
  depreciationCostPerHour: number;

  @Field(() => Float)
  capitalCostPerHour: number;

  @Field(() => Float)
  profitPerHour: number;

  @Field(() => Float)
  totalHourlyRate: number;

  @Field(() => [HourlyRateCalculationDetail])
  calculationDetails: HourlyRateCalculationDetail[];

  // NUEVOS CAMPOS para 21 partidas PRECONS II
  @Field(() => [PartidaCalculationResult])
  partidas: PartidaCalculationResult[];

  @Field(() => SubtotalesType)
  subtotales: SubtotalesType;
}
