import { Field, ObjectType } from '@nestjs/graphql';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';
import { AutoMap } from '@automapper/classes';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { EquipmentDto } from '../../equipment/dto/equipment.dto';
import { RequestForDowngradeStateDto } from '../../request-for-downgrade-state/dto/request-for-downgrade-state.dto';
import { PersonPositionDto } from '../../person-position/dto/person-position.dto';
import { TechLowType } from 'src/ai-quip/tech-low-type/entities/tech-low-type.entity';

@ObjectType()
export class RequestsForTechnicalDowngradesDto {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'requests_for_technical_downgrades_id',
    ),
  })
  @AutoMap()
  id: string;

  //RequestDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.requestDateDescription,
  })
  @AutoMap()
  requestDate: string;

  //ApprovalDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.approvalDateDescription,
  })
  @AutoMap()
  approvalDate: string;

  //Description
  @Field({
    description: RequestsForTechnicalDowngradesRules.descriptionDescription,
  })
  @AutoMap()
  description: string;

  //TechParams
  @Field({
    description: RequestsForTechnicalDowngradesRules.techParamsDescription,
  })
  @AutoMap()
  techParams: string;

  //OtherBasicParams
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.otherBasicParamsDescription,
  })
  @AutoMap()
  otherBasicParams: string;

  //AttBasicParams
  @Field({
    description: RequestsForTechnicalDowngradesRules.attBasicParamsDescription,
  })
  @AutoMap()
  attBasicParams: string;

  //UpdatedDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.updatedDateDescription,
  })
  @AutoMap()
  updatedDate: string;

  //RepairsNumber
  @Field({
    description: RequestsForTechnicalDowngradesRules.repairsNumberDescription,
  })
  @AutoMap()
  repairsNumber: number;

  //StoppageDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.stoppageDateDescription,
  })
  @AutoMap()
  stoppageDate: string;

  //EstimatedRepairCost
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.estimatedRepairCostDescription,
  })
  @AutoMap()
  estimatedRepairCost: number;

  //TechEvaluation
  @Field({
    description: RequestsForTechnicalDowngradesRules.techEvaluationDescription,
  })
  @AutoMap()
  techEvaluation: string;

  //EconomicEvaluation
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicEvaluationDescription,
  })
  @AutoMap()
  economicEvaluation: string;

  //CommissionConclusions
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionConclusionsDescription,
  })
  commissionConclusions: string;

  //Destination
  @Field({
    description: RequestsForTechnicalDowngradesRules.destinationDescription,
  })
  destination: string;

  //CommissionPresident
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionPresidentDescription,
  })
  @AutoMap()
  commissionPresident: string;

  //CommissionPresidentDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.commissionPresidentDateDescription,
  })
  @AutoMap()
  commissionPresidentDate: string;

  //GeneralDirector
  @Field({
    description: RequestsForTechnicalDowngradesRules.generalDirectorDescription,
  })
  @AutoMap()
  generalDirector: string;

  //GeneralDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.generalDirectorDateDescription,
  })
  @AutoMap()
  generalDirectorDate: string;

  //EconomicDirector
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicDirectorDescription,
  })
  @AutoMap()
  economicDirector: string;

  //EconomicDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.economicDirectorDateDescription,
  })
  @AutoMap()
  economicDirectorDate: string;

  //EquipmentDirector
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.equipmentDirectorDescription,
  })
  @AutoMap()
  equipmentDirector: string;

  //EquipmentDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.equipmentDirectorDateDescription,
  })
  @AutoMap()
  equipmentDirectorDate: string;

  //ReparationEntityDirector
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDescription,
  })
  @AutoMap()
  reparationEntityDirector: string;

  //ReparationEntityDirectorDate
  @Field({
    description:
      RequestsForTechnicalDowngradesRules.reparationEntityDirectorDateDescription,
  })
  @AutoMap()
  reparationEntityDirectorDate: string;

  //Realations
  //MadeBy
  @Field(() => PersonPositionDto, {
    description: RequestsForTechnicalDowngradesRules.madeByDescription,
    nullable: false,
  })
  @AutoMap()
  madeBy: PersonPositionDto;

  //ApprovedBy
  @Field(() => PersonPositionDto, {
    description: RequestsForTechnicalDowngradesRules.approvedByDescription,
    nullable: false,
  })
  @AutoMap()
  approvedBy: PersonPositionDto;

  //DowngradeType
  @Field(() => TechLowType, {
    description: RequestsForTechnicalDowngradesRules.downgradeTypeDesciption,
    nullable: false,
  })
  @AutoMap()
  downgradeType: TechLowType;

  //State
  @Field(() => RequestForDowngradeStateDto, {
    description: RequestsForTechnicalDowngradesRules.stateDesciption,
  })
  @AutoMap()
  state: RequestForDowngradeStateDto;

  //Equipment
  @Field(() => EquipmentDto, { nullable: false })
  @AutoMap()
  equipment: EquipmentDto;
}
