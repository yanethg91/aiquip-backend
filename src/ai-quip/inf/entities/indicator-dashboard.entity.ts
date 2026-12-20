import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_indicator_dashboard' })
export class IndicatorDashboard extends CBaseEntity {
  @Column({ type: 'varchar', length: 10, name: 'indicator_code' })
  @Field({
    description:
      'Código de indicador (CT, UP, EEHP, EEMB, CDT, GM, IRG, IMTP, consumo_vs_normas)',
  })
  @AutoMap()
  indicatorCode: string;

  @Column({ type: 'decimal', precision: 14, scale: 4, name: 'value' })
  @Field(() => Int, { description: 'Valor del indicador' })
  @AutoMap()
  value: number;

  @Column({ type: 'varchar', length: 20, name: 'period' })
  @Field({ description: 'Período' })
  @AutoMap()
  period: string;

  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;
}
