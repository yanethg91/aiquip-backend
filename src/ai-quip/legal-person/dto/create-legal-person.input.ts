import { NotNumberStringValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, IsString } from '@nestjs/class-validator';
import { Field, InputType } from '@nestjs/graphql';
import { IsUUID, Validate, ValidateIf } from 'class-validator';
import { LegalPersonRegistry } from '../../legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from '../../legal-person-type/entities/legal-person-type.entity';
import { LegalPerson } from '../entities/legal-person.entity';
import { JoinColumn, ManyToOne } from 'typeorm';
import { Municipality } from '../../municipality/entities/municipality.entity';

@InputType()
export class CreateLegalPersonInput {
  @Field({
    description:
      'Iniciales de la persona jurídica. Ej. [ MINCONS, AICROS, etc ]',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  @ValidateIf((object, value) => value !== undefined || null)
  initials?: string;

  @Field({ description: 'Nombre completo de la persona jurídica.' })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  name: string;

  @Field({ description: 'Dirección donde está establecida.', nullable: true })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  @ValidateIf((object, value) => value !== undefined || null)
  address?: string;

  @Field({ description: 'Persona titular.', nullable: true })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  @ValidateIf((object, value) => value !== undefined || null)
  titular?: string;

  /** FK */
  @Field(() => String, {
    description: 'Legal Person Registry ID',
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  legalPersonRegistry: LegalPersonRegistry;

  @Field(() => String, {
    description: 'Legal Person Type ID',
  })
  @IsUUID()
  @IsNotEmpty()
  legalPersonType: LegalPersonType;

  @Field(() => String, {
    description: 'Legal Person Attended By Id',
    nullable: true,
  })
  @IsUUID()
  @IsNotEmpty()
  @ValidateIf((object, value) => value !== undefined || null)
  attendedBy?: LegalPerson;

  /** Structure */
  @Field(() => String, {
    description: 'Legal Person Structure Parent Id',
    nullable: true,
  })
  @IsUUID()
  @IsNotEmpty()
  @ValidateIf((object, value) => value !== undefined || null)
  legalParent?: LegalPerson;

  @Field({
    description:
      'Código de la persona jurídica. Depende del tipo de registro al cual pertenezca.',
    nullable: true,
  })
  registryCode?: string;

  @Field({ description: 'Municipio de residencia.', nullable: true })
  municipalityId?: string;

  @Field(() => Municipality, {
    description: 'Municipio de residencia.',
    nullable: true,
  })
  municipality?: Municipality;
}
