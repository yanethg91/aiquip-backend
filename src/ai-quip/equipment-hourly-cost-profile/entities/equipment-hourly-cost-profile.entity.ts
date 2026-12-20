import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { LaborCostRule } from '../../labor-cost-rule/entities/labor-cost-rule.entity';
import { SocialChargeRule } from '../../social-charge-rule/entities/social-charge-rule.entity';
import { TaxRule } from '../../tax-rule/entities/tax-rule.entity';
import { RepairRule } from '../../repair-rule/entities/repair-rule.entity';
import { FuelCostRule } from '../../fuel-cost-rule/entities/fuel-cost-rule.entity';
import { OilCostRule } from '../../oil-cost-rule/entities/oil-cost-rule.entity';
import { GreaseCostRule } from '../../grease-cost-rule/entities/grease-cost-rule.entity';
import { DepreciationRule } from '../../depreciation-rule/entities/depreciation-rule.entity';
import { CapitalCostRule } from '../../capital-cost-rule/entities/capital-cost-rule.entity';
import { ProfitRule } from '../../profit-rule/entities/profit-rule.entity';
import { EquipmentHourlyCostProfilePartida } from './equipment-hourly-cost-profile-partida.entity';

@ObjectType()
@Entity({ name: 'equipment_hourly_cost_profile' })
export class EquipmentHourlyCostProfile extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único del perfil', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre descriptivo del perfil', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 100, nullable: false })
  @Field({ description: 'Tipo de equipo o maquinaria', nullable: false })
  @AutoMap()
  equipmentType: string;

  @Column({ type: 'float', nullable: false })
  @Field({ description: 'Horas anuales de trabajo estimadas', nullable: false })
  @AutoMap()
  annualHours: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de mano de obra por hora', nullable: false })
  @AutoMap()
  laborCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de cargas sociales por hora', nullable: false })
  @AutoMap()
  socialChargeCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de impuestos por hora', nullable: false })
  @AutoMap()
  taxCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de reparaciones por hora', nullable: false })
  @AutoMap()
  repairCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de combustible por hora', nullable: false })
  @AutoMap()
  fuelCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de aceite por hora', nullable: false })
  @AutoMap()
  oilCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de grasa por hora', nullable: false })
  @AutoMap()
  greaseCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de depreciación por hora', nullable: false })
  @AutoMap()
  depreciationCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Costo de capital por hora', nullable: false })
  @AutoMap()
  capitalCostPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Utilidad por hora', nullable: false })
  @AutoMap()
  profitPerHour: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Tarifa horaria total calculada', nullable: false })
  @AutoMap()
  totalHourlyRate: number;

  @Column({ type: 'date', nullable: false })
  @Field({ description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({ description: 'Indica si el perfil está activo', nullable: false })
  @AutoMap()
  isActive: boolean;

  @ManyToOne(() => LaborCostRule)
  @JoinColumn({ name: 'labor_cost_rule_id' })
  @Field(() => LaborCostRule, {
    nullable: true,
    description: 'Regla de costo de mano de obra',
  })
  @AutoMap()
  laborCostRule?: LaborCostRule;

  @ManyToOne(() => SocialChargeRule)
  @JoinColumn({ name: 'social_charge_rule_id' })
  @Field(() => SocialChargeRule, {
    nullable: true,
    description: 'Regla de cargas sociales',
  })
  @AutoMap()
  socialChargeRule?: SocialChargeRule;

  @ManyToOne(() => TaxRule)
  @JoinColumn({ name: 'tax_rule_id' })
  @Field(() => TaxRule, { nullable: true, description: 'Regla de impuestos' })
  @AutoMap()
  taxRule?: TaxRule;

  @ManyToOne(() => RepairRule)
  @JoinColumn({ name: 'repair_rule_id' })
  @Field(() => RepairRule, {
    nullable: true,
    description: 'Regla de reparaciones',
  })
  @AutoMap()
  repairRule?: RepairRule;

  @ManyToOne(() => FuelCostRule)
  @JoinColumn({ name: 'fuel_cost_rule_id' })
  @Field(() => FuelCostRule, {
    nullable: true,
    description: 'Regla de costo de combustible',
  })
  @AutoMap()
  fuelCostRule?: FuelCostRule;

  @ManyToOne(() => OilCostRule)
  @JoinColumn({ name: 'oil_cost_rule_id' })
  @Field(() => OilCostRule, {
    nullable: true,
    description: 'Regla de costo de aceite',
  })
  @AutoMap()
  oilCostRule?: OilCostRule;

  @ManyToOne(() => GreaseCostRule)
  @JoinColumn({ name: 'grease_cost_rule_id' })
  @Field(() => GreaseCostRule, {
    nullable: true,
    description: 'Regla de costo de grasa',
  })
  @AutoMap()
  greaseCostRule?: GreaseCostRule;

  @ManyToOne(() => DepreciationRule)
  @JoinColumn({ name: 'depreciation_rule_id' })
  @Field(() => DepreciationRule, {
    nullable: true,
    description: 'Regla de depreciación',
  })
  @AutoMap()
  depreciationRule?: DepreciationRule;

  @ManyToOne(() => CapitalCostRule)
  @JoinColumn({ name: 'capital_cost_rule_id' })
  @Field(() => CapitalCostRule, {
    nullable: true,
    description: 'Regla de costo de capital',
  })
  @AutoMap()
  capitalCostRule?: CapitalCostRule;

  @ManyToOne(() => ProfitRule)
  @JoinColumn({ name: 'profit_rule_id' })
  @Field(() => ProfitRule, { nullable: true, description: 'Regla de utilidad' })
  @AutoMap()
  profitRule?: ProfitRule;

  @OneToMany(
    () => EquipmentHourlyCostProfilePartida,
    (partida) => partida.profile,
    {
      cascade: true,
      eager: false,
    },
  )
  @Field(() => [EquipmentHourlyCostProfilePartida], {
    nullable: true,
    description: 'Partidas de cálculo PRECONS II (21 partidas)',
  })
  @AutoMap()
  partidas?: EquipmentHourlyCostProfilePartida[];
}
