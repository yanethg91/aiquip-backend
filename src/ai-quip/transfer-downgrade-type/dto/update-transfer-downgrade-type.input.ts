import { CreateTransferDowngradeTypeInput } from './create-transfer-downgrade-type.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength } from 'class-validator';
import { TransferDowngradeTypeRules } from '../../../config/rules/transfer-downgrade-type.rules';

@InputType()
export class UpdateTransferDowngradeTypeInput extends PartialType(
  CreateTransferDowngradeTypeInput,
) {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TransferDowngradeType id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  //Name
  @Field({
    description: TransferDowngradeTypeRules.nameDescription,
    nullable: TransferDowngradeTypeRules.nameNull,
  })
  @AutoMap()
  @MaxLength(TransferDowngradeTypeRules.nameLength)
  @Field(() => String)
  name?: string;
}
