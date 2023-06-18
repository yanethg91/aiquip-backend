import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { DowngradeComponentRules } from 'src/config/rules/downgrade-component.rules';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateDowngradeComponentInput } from './create-downgrade-component.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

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
  @MaxLength(DowngradeComponentRules.descriptLength)
  descript?: string;
}
