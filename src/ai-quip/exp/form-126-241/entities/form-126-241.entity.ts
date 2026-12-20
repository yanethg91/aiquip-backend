import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_form_126_241' })
export class Form126_241 extends CBaseEntity {
  @Column({ type: 'integer', name: 'year' })
  @Field({ description: 'Año', nullable: false })
  @AutoMap()
  year: number;

  @Column({ type: 'integer', name: 'quarter' })
  @Field({ description: 'Trimestre (1-4)', nullable: false })
  @AutoMap()
  quarter: number;

  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'float', name: 'physical_production' })
  @Field(() => Float, { description: 'Producción física', nullable: false })
  @AutoMap()
  physicalProduction: number;

  @Column({ type: 'jsonb', name: 'columns_1_to_11', nullable: true })
  @Field({ description: 'Columnas 1-11 del formulario', nullable: true })
  @AutoMap()
  columns1To11?: any;

  @Column({ type: 'float', name: 'average_norm' })
  @Field(() => Float, { description: 'Promedio de normas', nullable: false })
  @AutoMap()
  averageNorm: number;
}
