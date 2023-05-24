import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateEngineTypeInput } from './create-engine-type.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from 'class-validator';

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
  name?: string;

  @Field({ description: 'Iniciales del motor.', nullable: true })
  @AutoMap()
  initials?: string;
}
