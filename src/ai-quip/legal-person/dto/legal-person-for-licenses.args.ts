import { Field, InputType } from '@nestjs/graphql';

@InputType({ description: 'Datos de entrada' })
export class LegalPersonForLicensesArgs {
  @Field(() => [String], { description: 'Listado de identificadores únicos.' })
  legalPersonIds: string[];

  @Field({
    description:
      'Campo para verificar si se debe enviar la estructura de la persona legal.',
    nullable: true,
  })
  legalPersonStructure?: boolean;
}
