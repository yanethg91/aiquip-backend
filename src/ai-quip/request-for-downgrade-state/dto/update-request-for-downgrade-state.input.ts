import { CreateRequestForDowngradeStateInput } from './create-request-for-downgrade-state.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength } from 'class-validator';
import { RequestForDowngradeStateRules } from '../../../config/rules/request-for-downgrade-state.rules';

@InputType()
export class UpdateRequestForDowngradeStateInput extends PartialType(
  CreateRequestForDowngradeStateInput,
) {
  //ID
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'RequestForDowngradeState id',
    ),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  //Name
  @Field({
    description: RequestForDowngradeStateRules.nameDescription,
    nullable: RequestForDowngradeStateRules.nameNull,
  })
  @AutoMap()
  @MaxLength(RequestForDowngradeStateRules.nameLength)
  @Field(() => String)
  name?: string;
}
