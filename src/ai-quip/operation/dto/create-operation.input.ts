import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class CreateOperationInput {
  @Field(() => String, {
    description: 'Sólo admite letras, acentos y espacio entre palabras.',
  })
  @IsNotEmpty()
  @IsString()
  name: string;
}
