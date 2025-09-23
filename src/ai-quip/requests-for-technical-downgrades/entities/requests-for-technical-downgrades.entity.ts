import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { PersonPosition } from '../../person-position/entities/person-position.entity';
import { TechLowType } from '../../../ai-quip/tech-low-type/entities/tech-low-type.entity';
import { WorkflowStatus } from '../../../ai-quip/workflow-status/entities/workflow-status.entity';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';

@ObjectType()
@Entity({ name: 'requests_for_technical_downgrades' })
export class RequestsForTechnicalDowngrades extends CBaseEntity {
  //RequestDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.requestDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.requestDateNull,
    name: 'request_date',
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.requestDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.requestDateNull,
  })
  @AutoMap()
  requestDate: string;

  //ApprovalDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.approvalDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.approvalDateNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.approvalDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.approvalDateNull,
  })
  @AutoMap()
  approvalDate: string;

  //Description
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.descriptionUnique,
    nullable: RequestsForTechnicalDowngradesRules.descriptionNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.descriptionDescription,
    nullable: RequestsForTechnicalDowngradesRules.descriptionNull,
  })
  @AutoMap()
  description: string;

  //TechParams
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.techParamsUnique,
    nullable: RequestsForTechnicalDowngradesRules.techParamsNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.techParamsDescription,
    nullable: RequestsForTechnicalDowngradesRules.techParamsNull,
  })
  @AutoMap()
  techParams: string;

  //OtherBasicParams
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.otherBasicParamsUnique,
    nullable: RequestsForTechnicalDowngradesRules.otherBasicParamsNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.otherBasicParamsDescription,
    nullable: RequestsForTechnicalDowngradesRules.otherBasicParamsNull,
  })
  @AutoMap()
  otherBasicParams: string;

  //AttBasicParams
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.attBasicParamsUnique,
    nullable: RequestsForTechnicalDowngradesRules.attBasicParamsNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.attBasicParamsDescription,
    nullable: RequestsForTechnicalDowngradesRules.attBasicParamsNull,
  })
  @AutoMap()
  attBasicParams: string;

  //UpdatedDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.updatedDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.updatedDateNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.updatedDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.updatedDateNull,
  })
  @AutoMap()
  updatedDate: string;

  //RepairsNumber
  @Column({
    type: 'integer',
    unique: RequestsForTechnicalDowngradesRules.repairsNumberUnique,
    nullable: RequestsForTechnicalDowngradesRules.repairsNumberNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.repairsNumberDescription,
    nullable: RequestsForTechnicalDowngradesRules.repairsNumberNull,
  })
  @AutoMap()
  repairsNumber: number;

  //StoppageDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.stoppageDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.stoppageDateNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.stoppageDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.stoppageDateNull,
  })
  @AutoMap()
  stoppageDate: string;

  //EstimatedRepairCost
  @Column({
    type: 'decimal',
    unique: RequestsForTechnicalDowngradesRules.estimatedRepairCostUnique,
    nullable: RequestsForTechnicalDowngradesRules.estimatedRepairCostNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.estimatedRepairCostDescription,
    nullable: RequestsForTechnicalDowngradesRules.estimatedRepairCostNull,
  })
  @AutoMap()
  estimatedRepairCost: number;

  //TechEvaluation
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.techEvaluationUnique,
    nullable: RequestsForTechnicalDowngradesRules.techEvaluationNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.techEvaluationDescription,
    nullable: RequestsForTechnicalDowngradesRules.techEvaluationNull,
  })
  @AutoMap()
  techEvaluation: string;

  //EconomicEvaluation
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.economicEvaluationUnique,
    nullable: RequestsForTechnicalDowngradesRules.economicEvaluationNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicEvaluationDescription,
    nullable: RequestsForTechnicalDowngradesRules.economicEvaluationNull,
  })
  @AutoMap()
  economicEvaluation: string;

  //CommissionConclusions
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.commissionConclusionsUnique,
    nullable: RequestsForTechnicalDowngradesRules.commissionConclusionsNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionConclusionsDescription,
    nullable: RequestsForTechnicalDowngradesRules.commissionConclusionsNull,
  })
  @AutoMap()
  commissionConclusions: string;

  //Destination
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.destinationUnique,
    nullable: RequestsForTechnicalDowngradesRules.destinationNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.destinationDescription,
    nullable: RequestsForTechnicalDowngradesRules.destinationNull,
  })
  @AutoMap()
  destination: string;

  //CommissionPresident
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.commissionPresidentUnique,
    nullable: RequestsForTechnicalDowngradesRules.commissionPresidentNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionPresidentDescription,
    nullable: RequestsForTechnicalDowngradesRules.commissionPresidentNull,
  })
  @AutoMap()
  commissionPresident: string;

  //CommissionPresidentDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.commissionPresidentDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.commissionPresidentDateNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionPresidentDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.commissionPresidentDateNull,
  })
  @AutoMap()
  commissionPresidentDate: string;

  //GeneralDirector
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.generalDirectorUnique,
    nullable: RequestsForTechnicalDowngradesRules.generalDirectorNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.generalDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.generalDirectorNull,
  })
  @AutoMap()
  generalDirector: string;

  //GeneralDirectorDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.generalDirectorDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.generalDirectorDateNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.generalDirectorDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.generalDirectorDateNull,
  })
  @AutoMap()
  generalDirectorDate: string;

  //EconomicDirector
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.economicDirectorUnique,
    nullable: RequestsForTechnicalDowngradesRules.economicDirectorNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.economicDirectorNull,
  })
  @AutoMap()
  economicDirector: string;

  //EconomicDirectorDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.economicDirectorDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.economicDirectorDateNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicDirectorDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.economicDirectorDateNull,
  })
  @AutoMap()
  economicDirectorDate: string;

  //EquipmentDirector
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.equipmentDirectorUnique,
    nullable: RequestsForTechnicalDowngradesRules.equipmentDirectorNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.equipmentDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.equipmentDirectorNull,
  })
  @AutoMap()
  equipmentDirector: string;

  //EquipmentDirectorDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.equipmentDirectorDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.equipmentDirectorDateNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.equipmentDirectorDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.equipmentDirectorDateNull,
  })
  @AutoMap()
  equipmentDirectorDate: string;

  //ReparationEntityDirector
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.reparationEntityDirectorUnique,
    nullable: RequestsForTechnicalDowngradesRules.reparationEntityDirectorNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.reparationEntityDirectorNull,
  })
  @AutoMap()
  reparationEntityDirector: string;

  //ReparationEntityDirectorDate
  @Column({
    type: 'varchar',
    unique:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateUnique,
    nullable:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateNull,
  })
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateDescription,
    nullable:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateNull,
  })
  @AutoMap()
  reparationEntityDirectorDate: string;

  //Realations
  //MadeBy
  @ManyToOne(
    () => PersonPosition,
    (madeBy) => madeBy.requestForTechnicalDowngradeMadeBy,
  )
  @JoinColumn({ name: 'madeBy_id' })
  @Field(() => PersonPosition, {
    description: RequestsForTechnicalDowngradesRules.madeByDescription,
    nullable: RequestsForTechnicalDowngradesRules.madeByNull,
  })
  @AutoMap()
  madeBy: PersonPosition;

  //ApprovedBy
  @ManyToOne(
    () => PersonPosition,
    (approvedBy) => approvedBy.requestForTechnicalDowngradeMadeBy,
  )
  @JoinColumn({ name: 'approvedBy_id' })
  @Field(() => PersonPosition, {
    description: RequestsForTechnicalDowngradesRules.approvedByDescription,
    nullable: RequestsForTechnicalDowngradesRules.approvedByNull,
  })
  @AutoMap()
  approvedBy: PersonPosition;

  //Equipment
  @ManyToOne(() => Equipment)
  @JoinColumn({ name: 'equipment_id' })
  @Field(() => Equipment, {
    description: RequestsForTechnicalDowngradesRules.equipmentDescription,
    nullable: false,
  })
  @AutoMap()
  equipment: Equipment;

  //State
  @ManyToOne(
    () => WorkflowStatus,
    (state) => state.requestsForTransfersDowngrades,
  )
  @JoinColumn({ name: 'state_id' })
  @Field(() => WorkflowStatus, {
    description: RequestsForTechnicalDowngradesRules.stateDesciption,
    nullable: false,
  })
  @AutoMap()
  state: WorkflowStatus;

  //DowngradeType
  @ManyToOne(
    () => TechLowType,
    (downgradeType) => downgradeType.requestForTechnicalDowngrades,
  )
  @JoinColumn({ name: 'lowType_id' })
  @Field(() => TechLowType, {
    description: 'Tipo de baja',
  })
  @AutoMap()
  downgradeType: TechLowType;

  @ManyToOne(
    () => LegalPerson,
    (issuingLegalPerson: LegalPerson) =>
      issuingLegalPerson.technicalRequestsIssued,
  )
  @Field(() => LegalPerson, {
    description: 'Relación con LegalPerson',
    nullable: true,
  })
  @AutoMap()
  issuingLegalPerson: LegalPerson;

  @Column({ type: 'boolean', name: 'is_approved', nullable: true })
  @Field(() => Boolean, { nullable: true })
  isApproved: boolean;
}
