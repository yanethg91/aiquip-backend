import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { CreateDowngradeComponentStateInput } from './create-downgrade-component-state.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { DowngradeComponentStateRules } from '../../../config/rules/downgrade-component-state.rules';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class UpdateDowngradeComponentStateInput extends PartialType(
  CreateDowngradeComponentStateInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription(
      'DowngradeComponentStateTest id',
    ),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del estado del componente de baja.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentStateRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;
}
