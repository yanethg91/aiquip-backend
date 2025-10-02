import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Permission {
  /**
   * Unique identifier for a permission
   */
  @Field({ description: 'Identificador del permiso.' })
  name?: string;

  /**
   * Name that will be showed on the user interface
   */
  @Field({ description: 'Nombre que se mostrará en la interfaz de usuario.' })
  humanName?: string;
}
