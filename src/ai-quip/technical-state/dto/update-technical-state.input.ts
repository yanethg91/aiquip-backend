import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from 'class-validator';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreateTechnicalStateInput } from './create-technical-state.input';
import { InputType, Field, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateTechnicalStateInput extends PartialType(
  CreateTechnicalStateInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('TechnicalState id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({ description: 'Nombre completo del estado técnico' })
  @AutoMap()
  name: string;

  @Field({
    description: 'Siglas del estado técnico.',
  })
  @AutoMap()
  initials: string;
}
