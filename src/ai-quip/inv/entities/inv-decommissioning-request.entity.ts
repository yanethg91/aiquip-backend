import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export type InvDecommissioningRequestState =
  | 'SOLICITADA'
  | 'APROBADA_EMPRESA'
  | 'DENEGADA_EMPRESA'
  | 'APROBADA_GRUPO'
  | 'DENEGADA_GRUPO';

@ObjectType()
@Entity({ name: 'inv_decommissioning_request' })
@Index(['entityCode'])
@Index(['sigla'])
@Index(['status'])
export class InvDecommissioningRequest extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Codigo de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'text', name: 'cause' })
  @Field({ description: 'Causa de la baja tecnica' })
  @AutoMap()
  cause: string;

  @Column({ type: 'text', name: 'components', nullable: true })
  @Field({ description: 'Componentes (motor, agregados)', nullable: true })
  @AutoMap()
  components?: string;

  @Column({ type: 'text', name: 'attachments', nullable: true })
  @Field({ description: 'Adjuntos', nullable: true })
  @AutoMap()
  attachments?: string;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'status',
    default: 'SOLICITADA',
  })
  @Field({
    description:
      'Estado: SOLICITADA -> APROBADA/DENEGADA Empresa -> APROBADA/DENEGADA Grupo',
    defaultValue: 'SOLICITADA',
  })
  @AutoMap()
  status: InvDecommissioningRequestState;

  @Column({ type: 'date', name: 'request_date' })
  @Field({ description: 'Fecha de solicitud' })
  @AutoMap()
  requestDate: Date;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'approver_name',
    nullable: true,
  })
  @Field({ description: 'Aprobador', nullable: true })
  @AutoMap()
  approverName?: string;

  @Column({ type: 'date', name: 'approval_date', nullable: true })
  @Field({ description: 'Fecha de aprobacion', nullable: true })
  @AutoMap()
  approvalDate?: Date;
}
