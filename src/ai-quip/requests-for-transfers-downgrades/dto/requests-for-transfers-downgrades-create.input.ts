import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';
import { RequestsForTransfersDowngradesRules } from '../../../config/rules/requests-for-transfers-downgrades.rules';
import { IsNotEmpty, IsString } from 'class-validator';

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

  //InventaryNumber
  @Field({
    description: RequestsForTransfersDowngradesRules.inventaryNumberDescription,
    nullable: RequestsForTransfersDowngradesRules.inventaryNumberNull,
  })
  @AutoMap()
  @IsNotEmpty()
  inventaryNumber: string;

  //IssuingLegalPerson
  @Field({
    description:
      RequestsForTransfersDowngradesRules.issuingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.issuingLegalPersonNull,
  })
  @AutoMap()
  @IsNotEmpty()
  issuingLegalPerson: string;

  //ReceivingLegalPerson
  @Field({
    description:
      RequestsForTransfersDowngradesRules.receivingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.receivingLegalPersonNull,
  })
  @AutoMap()
  @IsNotEmpty()
  receivingLegalPerson: string;

  //RequestDate
  @Field({
    description: RequestsForTransfersDowngradesRules.requestDateDescription,
    nullable: RequestsForTransfersDowngradesRules.requestDateNull,
  })
  @AutoMap()
  @IsNotEmpty()
  requestDate: string;

  //State
  @Field({
    description: RequestsForTransfersDowngradesRules.stateDescription,
    nullable: RequestsForTransfersDowngradesRules.stateNull,
  })
  @AutoMap()
  state: string;

  //TypeOfTranfer
  @Field({
    description: RequestsForTransfersDowngradesRules.typeOfTranferDescription,
    nullable: RequestsForTransfersDowngradesRules.typeOfTransferNull,
  })
  @AutoMap()
  @IsNotEmpty()
  typeOfTranfer: string;
}
