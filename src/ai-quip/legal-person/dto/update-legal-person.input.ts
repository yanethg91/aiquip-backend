import { AutoMap } from '@automapper/classes';
import { CreateLegalPersonInput } from './create-legal-person.input';
import { Field, InputType, PartialType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { IsNotEmpty, IsString } from '@nestjs/class-validator';
import { IsUUID, Validate, ValidateIf } from 'class-validator';
import { NotNumberStringValidator } from '@ai-package/nest-common';
import { LegalPersonRegistry } from '../../legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from '../../legal-person-type/entities/legal-person-type.entity';
import { LegalPerson } from '../entities/legal-person.entity';
import { JoinColumn, ManyToOne } from 'typeorm';
import { Municipality } from '../../municipality/entities/municipality.entity';

@InputType()
export class UpdateLegalPersonInput extends PartialType(
  CreateLegalPersonInput,
) {
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPerson id'),
  })
  @AutoMap()
  id: string;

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

  @Field({
    description: 'Nombre completo de la persona jurídica.',
    nullable: true,
  })
  @AutoMap()
  @IsNotEmpty()
  @IsString()
  @Validate(NotNumberStringValidator)
  @ValidateIf((object, value) => value !== undefined || null)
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
    nullable: true,
  })
  @AutoMap()
  @IsUUID()
  @IsNotEmpty()
  @ValidateIf((object, value) => value !== undefined || null)
  legalPersonRegistry?: LegalPersonRegistry;

  @Field(() => String, {
    description: 'Legal Person Type ID',
    nullable: true,
  })
  @IsUUID()
  @IsNotEmpty()
  @ValidateIf((object, value) => value !== undefined || null)
  legalPersonType?: LegalPersonType;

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

  @Field(() => Municipality, {
    description: 'Municipio de residencia.',
    nullable: true,
  })
  municipality?: Municipality;
}
