import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { CreateDowngradeComponentInput } from './create-downgrade-component.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { DowngradeComponentRules } from '../../../config/rules/downgrade-component.rules';
import { GeneralMessages } from '../../../config/util/messages/general.messages';

@InputType()
export class UpdateDowngradeComponentInput extends PartialType(
  CreateDowngradeComponentInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('DowngradeComponentTest id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del componente de baja.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({
    description: 'Descripcion del componente de baja.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(DowngradeComponentRules.descriptionLength)
  description?: string;
}
