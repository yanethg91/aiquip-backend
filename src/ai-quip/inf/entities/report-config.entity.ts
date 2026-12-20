import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_report_config' })
export class ReportConfig extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 10, name: 'period_type' })
  @Field({ description: 'Tipo de período: BASE, PLAN' })
  @AutoMap()
  periodType: string;

  @Column({ type: 'varchar', length: 50, name: 'report_type' })
  @Field({ description: 'Tipo de informe (MTP-4-2, MTP-5, etc.)' })
  @AutoMap()
  reportType: string;

  @Column({ type: 'jsonb', name: 'selected_fields', nullable: true })
  @Field({ description: 'Campos seleccionados por el usuario', nullable: true })
  @AutoMap()
  selectedFields?: string[];

  @Column({ type: 'jsonb', name: 'criteria', nullable: true })
  @Field({ description: 'Criterios de filtrado', nullable: true })
  @AutoMap()
  criteria?: any;

  @Column({ type: 'jsonb', name: 'ordering', nullable: true })
  @Field({ description: 'Ordenamiento aplicado', nullable: true })
  @AutoMap()
  ordering?: any;

  @Column({ type: 'jsonb', name: 'filters', nullable: true })
  @Field({
    description: 'Filtros (marca-modelo, estado, etc.)',
    nullable: true,
  })
  @AutoMap()
  filters?: any;
}
