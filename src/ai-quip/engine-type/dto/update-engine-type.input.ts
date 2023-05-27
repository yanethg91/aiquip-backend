import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEngineTypeInput } from './create-engine-type.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from 'class-validator';
import { NotNumberStringValidator } from 'src/config/custom-class-validators/not-number-string.validator';

@InputType()
export class UpdateEngineTypeInput extends PartialType(CreateEngineTypeInput) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('EngineType id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({ description: 'Nombre completo del motor.', nullable: true })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  name?: string;

  @Field({ description: 'Iniciales del motor.', nullable: true })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  initials?: string;
}
