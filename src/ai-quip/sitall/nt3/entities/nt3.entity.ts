import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'sitall_nt3_order_register' })
@Index(['workshop', 'workOrderNumber'])
@Index(['sigla', 'registrationDate'])
export class Nt3OrderRegister extends CBaseEntity {
  @Column({ type: 'varchar', length: 100, name: 'workshop' })
  @Field({ description: 'Taller' })
  @AutoMap()
  workshop: string;

  @Column({ type: 'varchar', length: 50, name: 'work_order_number' })
  @Field({ description: 'Número de orden de trabajo' })
  @AutoMap()
  workOrderNumber: string;

  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'date', name: 'registration_date' })
  @Field({ description: 'Fecha de registro' })
  @AutoMap()
  registrationDate: Date;

  @Column({ type: 'varchar', length: 20, name: 'status' })
  @Field({ description: 'Estado: OPEN, IN_PROCESS, FINISHED, INVOICED' })
  @AutoMap()
  status: 'OPEN' | 'IN_PROCESS' | 'FINISHED' | 'INVOICED';

  @Column({ type: 'int', name: 'related_nt2_id', nullable: true })
  @Field(() => Int, { description: 'ID relacionado con NT-2', nullable: true })
  @AutoMap()
  relatedNt2Id?: number;
}
