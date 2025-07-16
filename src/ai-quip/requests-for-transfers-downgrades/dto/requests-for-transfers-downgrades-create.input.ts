import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesRules } from '../../../config/rules/requests-for-transfers-downgrades.rules';
import { IsNotEmpty, IsUUID } from 'class-validator';
import { Equipment } from '../../equipment/entities/equipment.entity';
import { Province } from '../../province/entities/province.entity';
import { TechLowType } from '../../../ai-quip/tech-low-type/entities/tech-low-type.entity';
import { WorkflowStatusDto } from '../../../ai-quip/workflow-status/dto/workflow-status.dto';
import { LegalPersonDto } from '../../../ai-quip/legal-person/dto/legal-person.dto';

@InputType()
export class CreateRequestsForTransfersDowngradesInput {
  //RequestNumber
  @Field({
    description: RequestsForTransfersDowngradesRules.requestNumberDescription,
    nullable: RequestsForTransfersDowngradesRules.requestNumberNull,
  })
  @AutoMap()
  @IsNotEmpty()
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
  @IsNotEmpty()
  requestDate: string;

  //Relations
  //IssuingLegalPerson
  @Field(() => String, {
    description:
      RequestsForTransfersDowngradesRules.issuingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.issuingLegalPersonNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  issuingLegalPerson: LegalPersonDto;

  //ReceivingLegalPerson
  @Field(() => String, {
    description:
      RequestsForTransfersDowngradesRules.receivingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.receivingLegalPersonNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  receivingLegalPerson: LegalPersonDto;

  //DowngradeType
  @Field(() => String, {
    description: RequestsForTransfersDowngradesRules.typeOfTranferDescription,
    nullable: RequestsForTransfersDowngradesRules.typeOfTransferNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  downgradeType: TechLowType;

  //State
  @Field(() => String, {
    description: RequestsForTransfersDowngradesRules.stateDescription,
    nullable: RequestsForTransfersDowngradesRules.stateNull,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  state: WorkflowStatusDto;

  //Province
  @Field(() => String, { description: 'Provincia', nullable: true })
  @AutoMap()
  @IsUUID()
  province: Province;

  //Equipment
  @Field(() => String, { description: 'Equipo', nullable: false })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  equipment: Equipment;
}
