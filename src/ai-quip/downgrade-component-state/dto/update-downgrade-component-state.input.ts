import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { DowngradeComponentStateRules } from 'src/config/rules/downgrade-component-state.rules';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateDowngradeComponentStateInput } from './create-downgrade-component-state.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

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
