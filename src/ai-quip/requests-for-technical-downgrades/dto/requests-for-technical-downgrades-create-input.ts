import { Field, InputType } from '@nestjs/graphql';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsNumber, IsString, IsUUID } from 'class-validator';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { PersonPosition } from '../../person-position/entities/person-position.entity';
import { WorkflowStatus } from '../../../ai-quip/workflow-status/entities/workflow-status.entity';
import { TechLowType } from '../../../ai-quip/tech-low-type/entities/tech-low-type.entity';

@InputType()
export class CreateRequestsForTechnicalDowngradesInput {
  //RequestDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.requestDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.requestDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  requestDate: string;

  //ApprovalDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.approvalDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.approvalDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  approvalDate: string;

  //Description
  @Field({
    description: RequestsForTechnicalDowngradesRules.descriptionDescription,
    nullable: RequestsForTechnicalDowngradesRules.descriptionNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  description: string;

  //TechParams
  @Field({
    description: RequestsForTechnicalDowngradesRules.techParamsDescription,
    nullable: RequestsForTechnicalDowngradesRules.techParamsNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  techParams: string;

  //OtherBasicParams
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.otherBasicParamsDescription,
    nullable: RequestsForTechnicalDowngradesRules.otherBasicParamsNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  otherBasicParams: string;

  //AttBasicParams
  @Field({
    description: RequestsForTechnicalDowngradesRules.attBasicParamsDescription,
    nullable: RequestsForTechnicalDowngradesRules.attBasicParamsNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  attBasicParams: string;

  //UpdatedDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.updatedDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.updatedDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  updatedDate: string;

  //RepairsNumber
  @Field({
    description: RequestsForTechnicalDowngradesRules.repairsNumberDescription,
    nullable: RequestsForTechnicalDowngradesRules.repairsNumberNull,
  })
  @AutoMap()
  @IsNumber()
  @IsNotEmpty()
  repairsNumber: number;

  //StoppageDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.stoppageDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.stoppageDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  stoppageDate: string;

  //EstimatedRepairCost
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.estimatedRepairCostDescription,
    nullable: RequestsForTechnicalDowngradesRules.estimatedRepairCostNull,
  })
  @AutoMap()
  @IsNumber()
  @IsNotEmpty()
  estimatedRepairCost: number;

  //TechEvaluation
  @Field({
    description: RequestsForTechnicalDowngradesRules.techEvaluationDescription,
    nullable: RequestsForTechnicalDowngradesRules.techEvaluationNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  techEvaluation: string;

  //EconomicEvaluation
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicEvaluationDescription,
    nullable: RequestsForTechnicalDowngradesRules.economicEvaluationNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  economicEvaluation: string;

  //CommissionConclusions
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionConclusionsDescription,
    nullable: RequestsForTechnicalDowngradesRules.commissionConclusionsNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  commissionConclusions: string;

  //Destination
  @Field({
    description: RequestsForTechnicalDowngradesRules.destinationDescription,
    nullable: RequestsForTechnicalDowngradesRules.destinationNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  destination: string;

  //CommissionPresident
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionPresidentDescription,
    nullable: RequestsForTechnicalDowngradesRules.commissionPresidentNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  commissionPresident: string;

  //CommissionPresidentDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionPresidentDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.commissionPresidentDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  commissionPresidentDate: string;

  //GeneralDirector
  @Field({
    description: RequestsForTechnicalDowngradesRules.generalDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.generalDirectorNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  generalDirector: string;

  //GeneralDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.generalDirectorDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.generalDirectorDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  generalDirectorDate: string;

  //EconomicDirector
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.economicDirectorNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  economicDirector: string;

  //EconomicDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicDirectorDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.economicDirectorDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  economicDirectorDate: string;

  //EquipmentDirector
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.equipmentDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.equipmentDirectorNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  equipmentDirector: string;

  //EquipmentDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.equipmentDirectorDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.equipmentDirectorDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  equipmentDirectorDate: string;

  //ReparationEntityDirector
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDescription,
    nullable: RequestsForTechnicalDowngradesRules.reparationEntityDirectorNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  reparationEntityDirector: string;

  //ReparationEntityDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateDescription,
    nullable:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateNull,
  })
  @AutoMap()
  @IsString()
  @IsNotEmpty()
  reparationEntityDirectorDate: string;

  //Relations
  //MadeBy
  @Field(() => String, {
    description: RequestsForTechnicalDowngradesRules.madeByDescription,
    nullable: RequestsForTechnicalDowngradesRules.madeByNull,
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  madeBy: PersonPosition;

  //ApprovedBy
  @Field(() => String, {
    description: RequestsForTechnicalDowngradesRules.approvedByDescription,
    nullable: RequestsForTechnicalDowngradesRules.approvedByNull,
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  approvedBy: PersonPosition;

  //Equipment
  @Field(() => String, {
    description: RequestsForTechnicalDowngradesRules.equipmentDescription,
    nullable: false,
  })
  @AutoMap()
  equipment: Equipment;

  //DowngradeType
  @Field(() => String, {
    description: RequestsForTechnicalDowngradesRules.downgradeTypeDesciption,
    nullable: false,
  })
  @AutoMap()
  downgradeType: TechLowType;

  //State
  @Field(() => String, {
    description: RequestsForTechnicalDowngradesRules.stateDesciption,
    nullable: false,
  })
  @AutoMap()
  @IsUUID()
  state: WorkflowStatus;
}
