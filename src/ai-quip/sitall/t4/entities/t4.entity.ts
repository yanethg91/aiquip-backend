import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'sitall_t4_tag' })
@Index(['workshop', 'sigla'])
@Index(['sigla', 'componentNumber'])
export class T4Tag extends CBaseEntity {
  @Column({ type: 'varchar', length: 100, name: 'workshop' })
  @Field({ description: 'Taller' })
  @AutoMap()
  workshop: string;

  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 50, name: 'component_number' })
  @Field({ description: 'Número de pieza/agregado' })
  @AutoMap()
  componentNumber: string;

  @Column({ type: 'varchar', length: 50, name: 'cost_center' })
  @Field({ description: 'Centro de costo' })
  @AutoMap()
  costCenter: string;

  @Column({ type: 'date', name: 'tag_date' })
  @Field({ description: 'Fecha del marbete' })
  @AutoMap()
  tagDate: Date;

  @Column({ type: 'varchar', length: 100, name: 'responsible' })
  @Field({ description: 'Responsable' })
  @AutoMap()
  responsible: string;

  @Column({ type: 'varchar', length: 20, default: 'IN_REPAIR', name: 'status' })
  @Field({
    description: 'Estado: IN_REPAIR, REPAIRED, SCRAPPED',
    defaultValue: 'IN_REPAIR',
  })
  @AutoMap()
  status: 'IN_REPAIR' | 'REPAIRED' | 'SCRAPPED';
}
