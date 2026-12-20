import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface ComponentCondition {
  componentType:
    | 'ENGINE'
    | 'AGGREGATE'
    | 'ACCESSORY'
    | 'TIRE'
    | 'BATTERY'
    | 'OTHER';
  identifier: string;
  condition: string;
  observations?: string;
}

@ObjectType()
@Entity({ name: 'sitall_nt1_reception' })
@Index(['workOrderNumber'], { unique: true })
@Index(['sigla', 'receptionDate'])
export class Nt1Reception extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 50,
    name: 'work_order_number',
    unique: true,
  })
  @Field({ description: 'Número de orden de trabajo' })
  @AutoMap()
  workOrderNumber: string;

  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'date', name: 'reception_date' })
  @Field({ description: 'Fecha de recepción' })
  @AutoMap()
  receptionDate: Date;

  @Column({ type: 'time', name: 'reception_time' })
  @Field({ description: 'Hora de recepción' })
  @AutoMap()
  receptionTime: string;

  @Column({ type: 'text', name: 'equipment_condition' })
  @Field({ description: 'Estado del equipo al ingreso' })
  @AutoMap()
  equipmentCondition: string;

  @Column({ type: 'jsonb', name: 'components_condition', nullable: true })
  @Field({ description: 'Estado de componentes', nullable: true })
  @AutoMap()
  componentsCondition?: ComponentCondition[];

  @Column({ type: 'varchar', length: 20, default: 'RECEIVED', name: 'status' })
  @Field({
    description: 'Estado: RECEIVED, IN_PROCESS, DELIVERED',
    defaultValue: 'RECEIVED',
  })
  @AutoMap()
  status: 'RECEIVED' | 'IN_PROCESS' | 'DELIVERED';

  @Column({ type: 'date', name: 'delivery_date', nullable: true })
  @Field({ description: 'Fecha de entrega', nullable: true })
  @AutoMap()
  deliveryDate?: Date;

  @Column({ type: 'time', name: 'delivery_time', nullable: true })
  @Field({ description: 'Hora de entrega', nullable: true })
  @AutoMap()
  deliveryTime?: string;

  @Column({ type: 'text', name: 'delivery_condition', nullable: true })
  @Field({ description: 'Estado del equipo a la entrega', nullable: true })
  @AutoMap()
  deliveryCondition?: string;
}
