import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEngineTypeInput } from './create-engine-type.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';
import { EngineTypeRules } from 'src/config/rules/engine-type.rules';

@InputType()
export class UpdateEngineTypeInput extends PartialType(CreateEngineTypeInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EngineType id'),
  })
  @AutoMap()
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field({
    description: 'Nombre completo del motor.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EngineTypeRules.nameLength)
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({
    description: 'Iniciales del motor.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EngineTypeRules.initialsLength)
  @Validate(NotNumberStringValidator)
  initials?: string;
}
