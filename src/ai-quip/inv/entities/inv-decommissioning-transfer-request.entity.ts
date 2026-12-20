import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export type InvDecommissioningTransferVariant =
  | 'UEB_SAME_COMPANY'
  | 'COMPANY_SAME_GROUP'
  | 'EXTERNAL_COMPANY'
  | 'OTHER_GROUP';

export type InvDecommissioningTransferState =
  | 'SOLICITADA'
  | 'APROBADA_EMPRESA'
  | 'DENEGADA_EMPRESA'
  | 'APROBADA_GRUPO'
  | 'DENEGADA_GRUPO'
  | 'APROBADA_MICONS'
  | 'DENEGADA_MICONS';

@ObjectType()
@Entity({ name: 'inv_decommissioning_transfer_request' })
@Index(['entityCode'])
@Index(['sigla'])
@Index(['status'])
export class InvDecommissioningTransferRequest extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Codigo de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({
    type: 'varchar',
    length: 30,
    name: 'transfer_variant',
  })
  @Field({
    description:
      'Variante: UEB misma compania, Compania mismo grupo, Compania externa, Otro grupo',
  })
  @AutoMap()
  transferVariant: InvDecommissioningTransferVariant;

  @Column({ type: 'text', name: 'reason', nullable: true })
  @Field({ description: 'Motivo de la transferencia', nullable: true })
  @AutoMap()
  reason?: string;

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
  status: InvDecommissioningTransferState;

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
