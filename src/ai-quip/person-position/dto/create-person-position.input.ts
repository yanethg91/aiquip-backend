import { AutoMap } from '@automapper/classes';
import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreatePersonPositionInput {
  @Field({ description: 'Nombre completo de la persona.' })
  @AutoMap()
  name: string;

  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: true,
  })
  @AutoMap()
  position?: string;
}
