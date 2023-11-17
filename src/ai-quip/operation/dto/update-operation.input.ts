import { CreateOperationInput } from './create-operation.input';
import { Field, ID, InputType, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateOperationInput extends PartialType(CreateOperationInput) {
  @Field(() => ID)
  id: string;

  @Field(() => String, {
    description: 'Sólo admite letras, acentos y espacio entre palabras.',
  })
  name: string;
}
