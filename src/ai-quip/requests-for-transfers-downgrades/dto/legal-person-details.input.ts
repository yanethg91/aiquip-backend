import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

@InputType()
export class LegalPersonDetailsInput {
  @Field(() => String, { description: 'ID' })
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => String, { description: 'Nombre' })
  @IsNotEmpty()
  @IsString()
  name: string;
}
