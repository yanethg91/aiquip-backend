import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { RequestForDowngradeStateRules } from '../../../config/rules/request-for-downgrade-state.rules';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import { RequestsForTechnicalDowngrades } from '../../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';

@ObjectType()
export class RequestForDowngradeStateDto {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'RequestForDowngradeState id',
    ),
  })
  @AutoMap()
  id: string;

  //Name
  @Field({
    description: RequestForDowngradeStateRules.nameDescription,
  })
  @AutoMap()
  @Field(() => String)
  name: string;

  //RequestForTechnicalDowngrade-Relation
  @Field(() => RequestsForTechnicalDowngrades, {
    description: RequestForDowngradeStateRules.techRequestRelation,
  })
  @AutoMap()
  requestsForTechnicalDowngrades: RequestsForTechnicalDowngrades[];

  //RequestsForTransfersDowngrades-Relation
  @Field(() => RequestsForTransfersDowngrades, {
    description: RequestForDowngradeStateRules.transferRequestRelation,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];
}
