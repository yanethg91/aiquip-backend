import { AutoMap } from '@automapper/classes';
import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateTechnicalStateInput {
  @Field({ description: 'Nombre completo del estado técnico' })
  @AutoMap()
  name: string;

  @Field({
    description: 'Siglas del estado técnico.',
  })
  @AutoMap()
  initials: string;
}
