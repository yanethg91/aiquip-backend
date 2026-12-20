import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { WorkflowStatus } from '../workflow-status/workflow-status.entity';
import { TransferDowngradeType } from '../transfer-downgrade-type/transfer-downgrade-type.entity';

/**
 * Estado de una solicitud de baja. Según el contrato del frontend:
 *  - `getRequestForDowngradeState` devuelve { id, name }
 *  - `findRequestForDowngradeStateById` devuelve { id, state { typeId, name } }
 *  - `findOneByTechLowName` devuelve { id, downgradeType { typeId, name } }
 */
@ObjectType('RequestForDowngradeState')
@Entity({ name: 'request_downgrade_states' })
export class RequestForDowngradeState {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  typeId: number;

  @ManyToOne(() => WorkflowStatus, { nullable: true })
  @JoinColumn({ name: 'stateId' })
  @Field(() => WorkflowStatus, { nullable: true })
  state: WorkflowStatus;

  @ManyToOne(() => TransferDowngradeType, { nullable: true })
  @JoinColumn({ name: 'downgradeTypeId' })
  @Field(() => TransferDowngradeType, { nullable: true })
  downgradeType: TransferDowngradeType;
}
