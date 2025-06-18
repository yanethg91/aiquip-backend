import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { SecurityRoleTechnicalDowngradeInput } from './security-role-technical-downgrade.input';
import { LegalPersonDetailsTechnicalDowngradeInput } from './legal-person-details-technical-downgrade.input';

@InputType()
export class SecurityUserDataTechnicalDowngradeInput {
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

  @Field(() => LegalPersonDetailsTechnicalDowngradeInput, {
    description: 'Detalles de la persona legal',
  })
  legalPersonDetails: LegalPersonDetailsTechnicalDowngradeInput;

  @Field(() => [SecurityRoleTechnicalDowngradeInput], {
    description: 'Arreglo de roles del usuario',
  })
  roles: SecurityRoleTechnicalDowngradeInput[];
}
