import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'inf_historical_series' })
export class HistoricalSeries extends CBaseEntity {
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

  @Column({ type: 'varchar', length: 50, name: 'series_type' })
  @Field({
    description:
      'Tipo de serie: producción, utilización horaria, consumo, indicadores',
  })
  @AutoMap()
  seriesType: string;

  @Column({ type: 'jsonb', name: 'values' })
  @Field({ description: 'Valores de la serie histórica' })
  @AutoMap()
  values: any;
}
