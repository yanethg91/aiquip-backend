import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { LegalPersonDetailsInput } from './legal-person-details.input';
import { SecurityRoleInput } from './security-role.input';

@InputType()
export class SecurityUserDataInput {
  @Field(() => String, { description: 'ID' })
  @IsNotEmpty()
  @IsUUID()
  id: string;

  @Field(() => String, { description: 'Nombre completo' })
  @IsNotEmpty()
  @IsString()
  fullName: string;

  @Field(() => String, { description: 'Email' })
  @IsNotEmpty()
  @IsString()
  email: string;

  @Field(() => String, { description: 'Nombre' })
  @IsNotEmpty()
  @IsString()
  firstName: string;

  @Field(() => String, { description: 'Apellidos' })
  @IsNotEmpty()
  @IsString()
  lastName: string;

  @Field(() => String, { description: 'Contraseña' })
  @IsNotEmpty()
  @IsString()
  password: string;

  @Field(() => Boolean)
  active: boolean;

  @Field(() => String, { description: 'Tipo de usuario' })
  @IsNotEmpty()
  @IsString()
  userType: string;

  @Field(() => LegalPersonDetailsInput, {
    description: 'Detalles de la persona legal',
  })
  legalPersonDetails: LegalPersonDetailsInput;

  @Field(() => [SecurityRoleInput], {
    description: 'Arreglo de roles del usuario',
  })
  roles: SecurityRoleInput[];
}
