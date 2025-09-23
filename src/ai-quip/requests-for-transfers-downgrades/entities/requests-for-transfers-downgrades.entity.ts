import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { RequestsForTransfersDowngradesRules } from '../../../config/rules/requests-for-transfers-downgrades.rules';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { Province } from '../../province/entities/province.entity';
import { TechLowType } from '../../../ai-quip/tech-low-type/entities/tech-low-type.entity';
import { WorkflowStatus } from '../../../ai-quip/workflow-status/entities/workflow-status.entity';

@ObjectType()
@Entity({ name: 'requests_for_transfers_downgrades' })
export class RequestsForTransfersDowngrades extends CBaseEntity {
  //RequestNumber
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.requestNumberUnique,
    nullable: RequestsForTransfersDowngradesRules.requestNumberNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.requestNumberDescription,
    nullable: RequestsForTransfersDowngradesRules.requestNumberNull,
  })
  @AutoMap()
  requestNumber: string;

  //SaleValue
  @Column({
    type: 'integer',
    unique: RequestsForTransfersDowngradesRules.saleValueUnique,
    nullable: RequestsForTransfersDowngradesRules.saleValueNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.saleValueDescription,
    nullable: RequestsForTransfersDowngradesRules.saleValueNull,
  })
  @AutoMap()
  saleValue: number;

  //Replacement
  @Column({
    type: 'integer',
    unique: RequestsForTransfersDowngradesRules.replacementUnique,
    nullable: RequestsForTransfersDowngradesRules.replacementNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.replacementDescription,
    nullable: RequestsForTransfersDowngradesRules.replacementNull,
  })
  @AutoMap()
  replacement: number;

  //CapRepair
  @Column({
    type: 'integer',
    unique: RequestsForTransfersDowngradesRules.capRepairUnique,
    nullable: RequestsForTransfersDowngradesRules.capRepairNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.capRepairDescription,
    nullable: RequestsForTransfersDowngradesRules.capRepairNull,
  })
  @AutoMap()
  capRepair: number;

  //Reason
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.reasonUnique,
    nullable: RequestsForTransfersDowngradesRules.reasonNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.reasonDescription,
    nullable: RequestsForTransfersDowngradesRules.reasonNull,
  })
  @AutoMap()
  reason: string;

  //ApplicantDirectorRol
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.applicantDirectorRolUnique,
    nullable: RequestsForTransfersDowngradesRules.applicantDirectorRolNull,
  })
  @Field({
    description:
      RequestsForTransfersDowngradesRules.applicantDirectorRolDescription,
    nullable: RequestsForTransfersDowngradesRules.applicantDirectorRolNull,
  })
  @AutoMap()
  applicantDirectorRol: string;

  //ApplicantContRol
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.applicantContRolUnique,
    nullable: RequestsForTransfersDowngradesRules.applicantContRolNull,
  })
  @Field({
    description:
      RequestsForTransfersDowngradesRules.applicantContRolDescription,
    nullable: RequestsForTransfersDowngradesRules.applicantContRolNull,
  })
  @AutoMap()
  applicantContRol: string;

  //InterestedDirectorRol
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.interestedDirectorRolUnique,
    nullable: RequestsForTransfersDowngradesRules.interestedDirectorRolNull,
  })
  @Field({
    description:
      RequestsForTransfersDowngradesRules.interestedDirectorRolDescription,
    nullable: RequestsForTransfersDowngradesRules.interestedDirectorRolNull,
  })
  @AutoMap()
  interestedDirectorRol: string;

  //InterestedContRol
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.interestedContRolUnique,
    nullable: RequestsForTransfersDowngradesRules.interestedContRolNull,
  })
  @Field({
    description:
      RequestsForTransfersDowngradesRules.interestedContRolDescription,
    nullable: RequestsForTransfersDowngradesRules.interestedContRolNull,
  })
  @AutoMap()
  interestedContRol: string;

  //RequestDate
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.requestDateUnique,
    nullable: RequestsForTransfersDowngradesRules.requestDateNull,
    name: 'request_date',
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.requestDateDescription,
    nullable: RequestsForTransfersDowngradesRules.requestDateNull,
  })
  @AutoMap()
  requestDate: string;

  //Relations
  //IssuingLegalPerson
  @ManyToOne(
    () => LegalPerson,
    (issuingLegalPerson) => issuingLegalPerson.transferRequestsIssued,
  )
  @JoinColumn({ name: 'issuingLegalPerson_id' })
  @Field(() => LegalPerson, {
    description:
      RequestsForTransfersDowngradesRules.issuingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.issuingLegalPersonNull,
  })
  @AutoMap()
  issuingLegalPerson: LegalPerson;

  //ReceivingLegalPerson
  @ManyToOne(
    () => LegalPerson,
    (receivingLegalPerson) => receivingLegalPerson.transferRequestsIssued,
  )
  @JoinColumn({ name: 'receivingLegalPerson_id' })
  @Field(() => LegalPerson, {
    description:
      RequestsForTransfersDowngradesRules.receivingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.receivingLegalPersonNull,
  })
  @AutoMap()
  receivingLegalPerson: LegalPerson;

  //Equipment
  @ManyToOne(() => Equipment)
  @JoinColumn({ name: 'equipment_id' })
  @Field(() => Equipment, {
    description: 'Equipo al que está asociada la baja por traslado',
    nullable: true,
  })
  @AutoMap()
  equipment: Equipment;

  //Province
  @ManyToOne(
    () => Province,
    (province) => province.requestsForTransfersDowngrades,
  )
  @JoinColumn({ name: 'province_id' })
  @Field(() => Province, {
    description: 'Provincia de la entidad receptora',
  })
  @AutoMap()
  province: Province;

  //DowngradeType
  @ManyToOne(
    () => TechLowType,
    (downgradeType) => downgradeType.requestsForTransfersDowngrades,
  )
  @JoinColumn({ name: 'lowType_id' })
  @Field(() => TechLowType, {
    description: 'Tipo de baja',
  })
  @AutoMap()
  downgradeType: TechLowType;

  //State
  @ManyToOne(
    () => WorkflowStatus,
    (state) => state.requestsForTransfersDowngrades,
  )
  @JoinColumn({ name: 'state_id' })
  @Field(() => WorkflowStatus, {
    description: 'Estado de la solicitud de baja',
  })
  @AutoMap()
  state: WorkflowStatus;

  @Column({ type: 'boolean', name: 'is_approved', nullable: true })
  @Field(() => Boolean, { nullable: true })
  isApproved: boolean;
}
