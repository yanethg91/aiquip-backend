import { ObjectType, Field } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { RequestsForTransfersDowngradesRules } from '../../../config/rules/requests-for-transfers-downgrades.rules';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { Province } from '../../province/entities/province.entity';
import { TechLowType } from '../../../ai-quip/tech-low-type/entities/tech-low-type.entity';
import { WorkflowStatusDto } from '../../../ai-quip/workflow-status/dto/workflow-status.dto';

@ObjectType()
export class RequestsForTransfersDowngradesDto {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'requests_for_transfers_downgrades_id',
    ),
  })
  @AutoMap()
  id: string;

  //RequestNumber
  @Field({
    description: RequestsForTransfersDowngradesRules.requestNumberDescription,
    nullable: RequestsForTransfersDowngradesRules.requestNumberNull,
  })
  @AutoMap()
  requestNumber: string;

  //SaleValue
  @Field({
    description: RequestsForTransfersDowngradesRules.saleValueDescription,
    nullable: RequestsForTransfersDowngradesRules.saleValueNull,
  })
  @AutoMap()
  saleValue: number;

  //Replacement
  @Field({
    description: RequestsForTransfersDowngradesRules.replacementDescription,
    nullable: RequestsForTransfersDowngradesRules.replacementNull,
  })
  @AutoMap()
  replacement: number;

  //CapRepair
  @Field({
    description: RequestsForTransfersDowngradesRules.capRepairDescription,
    nullable: RequestsForTransfersDowngradesRules.capRepairNull,
  })
  @AutoMap()
  capRepair: number;

  //Reason
  @Field({
    description: RequestsForTransfersDowngradesRules.reasonDescription,
    nullable: RequestsForTransfersDowngradesRules.reasonNull,
  })
  @AutoMap()
  reason: string;

  //ApplicantDirectorRol
  @Field({
    description:
      RequestsForTransfersDowngradesRules.applicantDirectorRolDescription,
    nullable: RequestsForTransfersDowngradesRules.applicantDirectorRolNull,
  })
  @AutoMap()
  applicantDirectorRol: string;

  //ApplicantContRol
  @Field({
    description:
      RequestsForTransfersDowngradesRules.applicantContRolDescription,
    nullable: RequestsForTransfersDowngradesRules.applicantContRolNull,
  })
  @AutoMap()
  applicantContRol: string;

  //InterestedDirectorRol
  @Field({
    description:
      RequestsForTransfersDowngradesRules.interestedDirectorRolDescription,
    nullable: RequestsForTransfersDowngradesRules.interestedDirectorRolNull,
  })
  @AutoMap()
  interestedDirectorRol: string;

  //InterestedContRol
  @Field({
    description:
      RequestsForTransfersDowngradesRules.interestedContRolDescription,
    nullable: RequestsForTransfersDowngradesRules.interestedContRolNull,
  })
  @AutoMap()
  interestedContRol: string;

  //RequestDate
  @Field({
    description: RequestsForTransfersDowngradesRules.requestDateDescription,
    nullable: RequestsForTransfersDowngradesRules.requestDateNull,
  })
  @AutoMap()
  requestDate: string;

  //Relations
  //IssuingLegalPerson
  @Field({
    description:
      RequestsForTransfersDowngradesRules.issuingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.issuingLegalPersonNull,
  })
  @AutoMap()
  issuingLegalPerson: LegalPerson;

  //ReceivingLegalPerson
  @Field({
    description:
      RequestsForTransfersDowngradesRules.receivingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.receivingLegalPersonNull,
  })
  @AutoMap()
  receivingLegalPerson: LegalPerson;

  //DowngradeType
  @Field(() => TechLowType, {
    description: RequestsForTransfersDowngradesRules.typeOfTranferDescription,
    nullable: RequestsForTransfersDowngradesRules.typeOfTransferNull,
  })
  @AutoMap()
  downgradeType: TechLowType;

  //State
  @Field(() => WorkflowStatusDto, {
    description: RequestsForTransfersDowngradesRules.stateDescription,
    nullable: RequestsForTransfersDowngradesRules.stateNull,
  })
  @AutoMap()
  state: WorkflowStatusDto;

  //Province
  @Field(() => Province, { nullable: true })
  @AutoMap()
  province: Province;

  //Equipment
  @Field(() => Equipment, { description: 'Equipo', nullable: false })
  @AutoMap()
  equipment: Equipment;
}
