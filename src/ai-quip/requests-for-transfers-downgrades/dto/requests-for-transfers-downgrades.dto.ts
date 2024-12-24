import { ObjectType, Field } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { RequestsForTransfersDowngradesRules } from '../../../config/rules/requests-for-transfers-downgrades.rules';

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
  })
  @AutoMap()
  requestNumber: string;

  //InventaryNumber
  @Field({
    description: RequestsForTransfersDowngradesRules.inventaryNumberDescription,
  })
  @AutoMap()
  inventaryNumber: string;

  //IssuingLegalPerson
  @Field({
    description:
      RequestsForTransfersDowngradesRules.issuingLegalPersonDescription,
  })
  @AutoMap()
  issuingLegalPerson: string;

  //ReceivingLegalPerson
  @Field({
    description:
      RequestsForTransfersDowngradesRules.receivingLegalPersonDescription,
  })
  @AutoMap()
  receivingLegalPerson: string;

  //RequestDate
  @Field({
    description: RequestsForTransfersDowngradesRules.requestDateDescription,
  })
  @AutoMap()
  requestDate: string;

  //State
  @Field({
    description: RequestsForTransfersDowngradesRules.stateDescription,
  })
  @AutoMap()
  state: string;

  //TypeOfTranfer
  @Field({
    description: RequestsForTransfersDowngradesRules.typeOfTranferDescription,
  })
  @AutoMap()
  typeOfTransfer: string;
}
