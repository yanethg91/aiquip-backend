import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateEngineTypeInput {
  @Field({ description: 'Nombre completo del motor.' })
  @AutoMap()
  name: string;

  @Field({ description: 'Iniciales del motor.' })
  @AutoMap()
  initials: string;
}
