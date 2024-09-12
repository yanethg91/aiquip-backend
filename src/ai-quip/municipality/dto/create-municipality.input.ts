import { InputType, Int, Field } from '@nestjs/graphql';

@InputType()
export class CreateMunicipalityInput {
  @Field({ description: 'Iniciales del municipio.' })
  initials?: string;

  @Field({ description: 'Código identificativo de la provincia' })
  code?: string;

  @Field({ description: 'Nombre completo de la provincia.' })
  name: string;

  @Field({ description: 'Identidicador del país al cual pertenece.' })
  provinceId: string;
}
