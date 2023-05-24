import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateCurrentSituationInput {
  @Field({ description: 'Nombre completo de la situación.' })
  @AutoMap()
  name: string;

  @Field({ description: 'Siglas de la situación.' })
  @AutoMap()
  initials: string;
}
