import { Field, Int, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { RequestsForTechnicalDowngrades } from '../../../ai-quip/requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { RequestsForTransfersDowngrades } from '../../../ai-quip/requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';
import { RequestForDowngradeStateRules } from '../../../config/rules/request-for-downgrade-state.rules';

@ObjectType()
export class WorkflowStatusDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('WorkflowStatus id'),
  })
  @AutoMap()
  id: string;

  @Field({ description: 'Nombre completo del estado de flujo de trabajo' })
  @AutoMap()
  name: string;

  @Field(() => Int, { nullable: true })
  typeId?: number;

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
