import { Field, InputType, PickType } from '@nestjs/graphql';
import { CreateLegalPersonInput } from './create-legal-person.input';

@InputType({ description: 'Datos de entrada' })
export class LegalPersonFindDto extends PickType(CreateLegalPersonInput, [
  'initials',
  'registryCode',
]) {
  @Field({
    description:
      'Código hash único autogenerado por aicros para cada persona jurídica.',
    nullable: true,
  })
  id?: string;
}
