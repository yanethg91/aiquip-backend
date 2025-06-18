import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';

@InputType()
export class SecurityRoleTechnicalDowngradeInput {
  @Field(() => String, { description: 'Nombre' })
  @IsNotEmpty()
  @IsString()
  name: string;
}
