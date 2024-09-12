import { Field, ObjectType } from '@nestjs/graphql';
import { LegalPerson } from '../entities/legal-person.entity';

@ObjectType()
export class LegalPersonLicenseDto {
  @Field(() => LegalPerson, { description: 'Datos de la Persona Legal' })
  legalPersonDetails: LegalPerson;

  @Field(() => [LegalPerson], {
    description: 'Listado de personas legales de la estructura',
  })
  structure: LegalPerson[];
}
