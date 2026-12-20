import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_production_c33' })
export class ProductionC33 extends CBaseEntity {
  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'month' })
  @Field({ description: 'Mes', nullable: false })
  @AutoMap()
  month: string;

  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 50, name: 'equipment_type' })
  @Field({ description: 'Tipo de equipo', nullable: false })
  @AutoMap()
  equipmentType: string;

  @Column({ type: 'float', name: 'production_by_norm', default: 0 })
  @Field(() => Float, { description: 'Producción por norma', defaultValue: 0 })
  @AutoMap()
  productionByNorm: number;

  @Column({ type: 'float', name: 'percentage_compliance', default: 0 })
  @Field(() => Float, {
    description: 'Porcentaje de cumplimiento',
    defaultValue: 0,
  })
  @AutoMap()
  percentageCompliance: number;

  @Column({ type: 'jsonb', name: 'monthly_totals_per_causal', nullable: true })
  @Field({
    description: 'Totales mensuales por causal',
    nullable: true,
  })
  @AutoMap()
  monthlyTotalsPerCausal?: any;

  @Column({ type: 'float', name: 'percentage_vs_fhe', default: 0 })
  @Field(() => Float, {
    description: 'Porcentaje vs FHE',
    defaultValue: 0,
  })
  @AutoMap()
  percentageVsFhe: number;
}
