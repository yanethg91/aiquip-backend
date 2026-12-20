import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_analysis_c37' })
export class AnalysisC37 extends CBaseEntity {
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

  @Column({ type: 'float', name: 'real_performance', default: 0 })
  @Field(() => Float, {
    description: 'Rendimiento real',
    defaultValue: 0,
  })
  @AutoMap()
  realPerformance: number;

  @Column({ type: 'float', name: 'norm_compliance_percent', default: 0 })
  @Field(() => Float, {
    description: 'Porcentaje de cumplimiento de norma',
    defaultValue: 0,
  })
  @AutoMap()
  normCompliancePercent: number;
}
