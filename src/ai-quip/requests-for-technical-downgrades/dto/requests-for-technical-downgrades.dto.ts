import { Field, ObjectType } from '@nestjs/graphql';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';
import { AutoMap } from '@automapper/classes';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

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

  //InventaryNumber
  @Field({
    description: RequestsForTechnicalDowngradesRules.inventaryNumberDescription,
  })
  @AutoMap()
  inventaryNumber: string;

  //LegalPersonCode
  @Field({
    description: RequestsForTechnicalDowngradesRules.legalPersonCodeDescription,
  })
  @AutoMap()
  legalPersonCode: string;

  //LegalPersonName
  @Field({
    description: RequestsForTechnicalDowngradesRules.legalPersonNameDescription,
  })
  @AutoMap()
  legalPersonName: string;

  //Province
  @Field({
    description: RequestsForTechnicalDowngradesRules.provinceDescription,
  })
  @AutoMap()
  province: string;

  //RequestDate
  @Field({
    description: RequestsForTechnicalDowngradesRules.requestDateDescription,
  })
  @AutoMap()
  requestDate: string;

  //State
  @Field({
    description: RequestsForTechnicalDowngradesRules.stateDesciption,
  })
  @AutoMap()
  state: string;
}
