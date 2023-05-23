import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { CreatePersonPositionInput } from './create-person-position.input';
import { InputType, Field, Int, PartialType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from 'class-validator';

@InputType()
export class UpdatePersonPositionInput extends PartialType(
  CreatePersonPositionInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('PersonPosition id'),
  })
  @AutoMap()
  @IsNotEmpty()
  id: string;

  @Field({ description: 'Nombre completo de la persona.', nullable: true })
  @AutoMap()
  name?: string;

  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: true,
  })
  @AutoMap()
  position?: string;
}
