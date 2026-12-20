import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface ScheduledWork {
  sigla: string;
  workOrderNumber: string;
  plannedStartDate: Date;
  plannedEndDate: Date;
  assignedWorkers: number[];
  priority: number;
}

@ObjectType()
@Entity({ name: 'sitall_nt4_production_order' })
@Index(['workshop', 'period'])
export class Nt4ProductionOrder extends CBaseEntity {
  @Column({ type: 'varchar', length: 100, name: 'workshop' })
  @Field({ description: 'Taller' })
  @AutoMap()
  workshop: string;

  @Column({ type: 'varchar', length: 20, name: 'period' })
  @Field({ description: 'Período (Mes/Año)' })
  @AutoMap()
  period: string;

  @Column({ type: 'jsonb', name: 'scheduled_work', default: [] })
  @Field({ description: 'Trabajos programados', nullable: true })
  @AutoMap()
  scheduledWork: ScheduledWork[];

  @Column({ type: 'date', name: 'issue_date' })
  @Field({ description: 'Fecha de emisión' })
  @AutoMap()
  issueDate: Date;

  @Column({ type: 'varchar', length: 20, default: 'PLANNED', name: 'status' })
  @Field({
    description: 'Estado: PLANNED, IN_PROGRESS, COMPLETED',
    defaultValue: 'PLANNED',
  })
  @AutoMap()
  status: 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';
}
