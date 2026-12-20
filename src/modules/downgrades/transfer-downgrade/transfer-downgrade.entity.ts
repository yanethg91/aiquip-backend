import { Field, ID, InputType, ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Equipment } from '../../equipment/equipment.entity';
import { RequestForDowngradeState } from '../../workflow/request-downgrade-state/request-downgrade-state.entity';
import { TransferDowngradeType } from '../../workflow/transfer-downgrade-type/transfer-downgrade-type.entity';
import { LegalPerson } from '../../legal-person/legal-person.entity';
import { Province } from '../../nomenclators/province/province.entity';

/**
 * Solicitud de baja por traslado (RF-INV-15): cuatro variantes —
 * UEB de la misma empresa, empresa del mismo grupo, empresa externa u otro
 * grupo (requiere aprobación MICONS) y traslado interno de empresa.
 */
@ObjectType('TransferDowngradeRequest')
@Entity({ name: 'transfer_downgrade_requests' })
export class TransferDowngradeRequest {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('integer', { nullable: true })
  @Field(() => Number, { nullable: true })
  requestNumber: number;

  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  requestDate: Date;

  /** Fecha de resolución (RF-INV-15): se registra al aprobar o denegar la solicitud. */
  @Column('datetime', { nullable: true })
  @Field(() => Date, { nullable: true })
  approvalDate: Date;

  @Column('decimal', { precision: 18, scale: 2, nullable: true })
  @Field(() => Number, { nullable: true })
  saleValue: number;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  replacement: boolean;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  capRepair: boolean;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  applicantDirectorRol: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  applicantContRol: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  interestedDirectorRol: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  interestedContRol: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  reason: string;

  @ManyToOne(() => LegalPerson, { nullable: true })
  @JoinColumn({ name: 'issuingLegalPersonId' })
  @Field(() => LegalPerson, { nullable: true })
  issuingLegalPerson: LegalPerson;

  @ManyToOne(() => LegalPerson, { nullable: true })
  @JoinColumn({ name: 'receivingLegalPersonId' })
  @Field(() => LegalPerson, { nullable: true })
  receivingLegalPerson: LegalPerson;

  @ManyToOne(() => Province, { nullable: true })
  @JoinColumn({ name: 'provinceId' })
  @Field(() => Province, { nullable: true })
  province: Province;

  @ManyToOne(() => TransferDowngradeType, { nullable: true })
  @JoinColumn({ name: 'downgradeTypeId' })
  @Field(() => TransferDowngradeType, { nullable: true })
  downgradeType: TransferDowngradeType;

  @ManyToOne(() => RequestForDowngradeState, { nullable: true })
  @JoinColumn({ name: 'stateId' })
  @Field(() => RequestForDowngradeState, { nullable: true })
  state: RequestForDowngradeState;

  @ManyToOne(() => Equipment, { nullable: true })
  @JoinColumn({ name: 'equipmentId' })
  @Field(() => Equipment, { nullable: true })
  equipment: Equipment;
}

@InputType()
export class CreateTransferDowngradeInput {
  @Field(() => String, { nullable: true })
  requestDate?: string;

  @Field(() => Number, { nullable: true })
  saleValue?: number;

  @Field(() => Boolean, { nullable: true })
  replacement?: boolean;

  @Field(() => Boolean, { nullable: true })
  capRepair?: boolean;

  @Field(() => String, { nullable: true })
  applicantDirectorRol?: string;

  @Field(() => String, { nullable: true })
  applicantContRol?: string;

  @Field(() => String, { nullable: true })
  interestedDirectorRol?: string;

  @Field(() => String, { nullable: true })
  interestedContRol?: string;

  @Field(() => String, { nullable: true })
  reason?: string;

  @Field(() => String, { nullable: true })
  issuingLegalPersonId?: string;

  @Field(() => String, { nullable: true })
  receivingLegalPersonId?: string;

  @Field(() => String, { nullable: true })
  provinceId?: string;

  @Field(() => String, { nullable: true })
  downgradeTypeId?: string;

  @Field(() => String, { nullable: true })
  equipmentId?: string;
}

@InputType('ApproveRequestForTransfersDowngradesInput')
export class ApproveTransferDowngradesInput {
  @Field(() => [String])
  ids: string[];

  @Field(() => GraphQLJSON, { nullable: true })
  securityUserData?: any;
}

@InputType('DenyRequestForTransfersDowngradesInput')
export class DenyTransferDowngradesInput extends ApproveTransferDowngradesInput {}
