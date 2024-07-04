import { AutoMap } from '@automapper/classes';
import { Field, ID, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { PrimaryGeneratedColumn } from 'typeorm';

@ObjectType()
export class OperationDto {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('Operation id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description: 'Nombre completo de la Operación',
  })
  @AutoMap()
  name: string;
}
