import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class SecurityRoleInput {
  @Field(() => String, { description: 'Nombre' })
  @IsNotEmpty()
  @IsString()
  name: string;
}
