import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateStructureInput {
  @Field({ description: 'Estructura directa superior.', nullable: true })
  parentId?: string;

  @Field({ description: 'Organización superior.', nullable: true })
  organizationId?: string;

  @Field({ description: 'Estructura superior que lo atiende.', nullable: true })
  attendedById?: string;

  @Field({ description: 'Persona jurídica asignada.', nullable: true })
  legalPersonId?: string;
}
