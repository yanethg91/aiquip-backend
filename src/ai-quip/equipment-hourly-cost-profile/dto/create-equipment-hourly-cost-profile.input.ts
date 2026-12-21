import { PartidaOrigenEnum } from '../../calculation-service/dto/calculation.dto';
import { Field, ID, InputType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  IsUUID,
  ValidateNested,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import {
  PartidaGrupo,
} from '../entities/equipment-hourly-cost-profile-partida.entity';

@InputType()
export class CreatePartidaInput {
  @Field(() => PartidaGrupo, {
    description: 'Grupo I-VI (1-6)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  grupo: PartidaGrupo;

  @Field({ description: 'Número de partida 1-21', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  numero: number;

  @Field({ description: 'Nombre descriptivo de la partida', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  nombre: string;

  @Field({ description: 'Fórmula PRECONS II aplicada', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsString()
  formula?: string;

  @Field(() => PartidaOrigenEnum, {
    description: 'Origen del valor: AUTO, MANUAL, CALC, MIX',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  origen: PartidaOrigenEnum;

  @Field({ description: 'Primer dato de entrada', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  valorDato1?: number;

  @Field({ description: 'Segundo dato de entrada', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  valorDato2?: number;

  @Field({ description: 'Valor intermedio calculado', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  valorCalculado?: number;

  @Field({ description: 'Importe final en $/h', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  importeHora: number;

  @Field(() => String, {
    description: 'Referencia a nomenclador de consumo',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  referenciaNomencladorId?: string;

  @Field(() => String, {
    description: 'ID de la regla de costo aplicada',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  reglaAplicadaId?: string;

  @Field({
    description: 'Orden de visualización',
    nullable: false,
    defaultValue: 0,
  })
  @AutoMap()
  @IsOptional()
  @IsNumber()
  orden?: number;

  @Field({ description: 'Visible en UI', nullable: false, defaultValue: true })
  @AutoMap()
  @IsOptional()
  visible?: boolean;

  @Field({
    description: 'Editable por usuario',
    nullable: false,
    defaultValue: false,
  })
  @AutoMap()
  @IsOptional()
  editable?: boolean;
}

@InputType()
export class CreateEquipmentHourlyCostProfileInput {
  @Field({ description: 'Código único del perfil', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  code: string;

  @Field({ description: 'Nombre descriptivo del perfil', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(150)
  name: string;

  @Field({ description: 'Tipo de equipo o maquinaria', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  equipmentType: string;

  @Field(() => Number, {
    description: 'Horas anuales de trabajo estimadas',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsNumber()
  annualHours: number;

  @Field(() => String, {
    description: 'Fecha de vigencia (YYYY-MM-DD)',
    nullable: false,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  effectiveDate: string;

  @Field({
    description: 'Indica si el perfil está activo',
    nullable: false,
    defaultValue: true,
  })
  @AutoMap()
  @IsNotEmpty()
  isActive: boolean;

  // Rule IDs opcionales para cálculo automático desde reglas
  @Field(() => String, {
    description: 'Regla de costo de mano de obra',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  laborCostRuleId?: string;

  @Field(() => String, {
    description: 'Regla de cargas sociales',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  socialChargeRuleId?: string;

  @Field(() => String, { description: 'Regla de impuestos', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  taxRuleId?: string;

  @Field(() => String, { description: 'Regla de reparaciones', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  repairRuleId?: string;

  @Field(() => String, {
    description: 'Regla de costo de combustible',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  fuelCostRuleId?: string;

  @Field(() => String, {
    description: 'Regla de costo de aceite',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  oilCostRuleId?: string;

  @Field(() => String, {
    description: 'Regla de costo de grasa',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  greaseCostRuleId?: string;

  @Field(() => String, { description: 'Regla de depreciación', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  depreciationRuleId?: string;

  @Field(() => String, {
    description: 'Regla de costo de capital',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  capitalCostRuleId?: string;

  @Field(() => String, { description: 'Regla de utilidad', nullable: true })
  @AutoMap()
  @IsOptional()
  @IsUUID()
  profitRuleId?: string;

  // Partidas opcionales (si se envían, se guardan como snapshot)
  @Field(() => [CreatePartidaInput], {
    description: 'Partidas de cálculo PRECONS II (21 partidas)',
    nullable: true,
  })
  @AutoMap()
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePartidaInput)
  partidas?: CreatePartidaInput[];
}
