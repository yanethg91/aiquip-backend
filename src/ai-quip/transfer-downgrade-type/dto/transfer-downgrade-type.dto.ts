import { Field, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { TransferDowngradeTypeRules } from '../../../config/rules/transfer-downgrade-type.rules';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';

@ObjectType()
export class TransferDowngradeTypeDto {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TransferDowngradeType id'),
  })
  @AutoMap()
  id: string;

  //Name
  @Field({
    description: TransferDowngradeTypeRules.nameDescription,
  })
  @AutoMap()
  @Field(() => String)
  name: string;

  //RequestsForTransfersDowngrades-Relation
  @Field(() => RequestsForTransfersDowngrades, {
    description: TransferDowngradeTypeRules.transferRequestRelation,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];
}
