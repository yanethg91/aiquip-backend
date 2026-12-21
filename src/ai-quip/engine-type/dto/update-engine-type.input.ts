import { CreateEngineTypeInput } from './create-engine-type.input';
import { Field, ID, InputType, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsUUID, MaxLength, Validate } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { GeneralMessages } from '../../../config/util/messages/general.messages';
import { EngineTypeRules } from '../../../config/rules/engine-type.rules';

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
  @Validate((object, value) => value !== undefined || null)
  name?: string;

  @Field({
    description: 'Iniciales del motor.',
    nullable: true,
  })
  @AutoMap()
  @MaxLength(EngineTypeRules.initialsLength)
  @Validate((object, value) => value !== undefined || null)
  initials?: string;
}
