import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { GeneralMessages } from 'src/config/util/messages/general.messages';
import { LegalPersonRegistryDto } from '../../legal-person-registry/dto/legal-person-registry.dto';
import { LegalPersonTypeDto } from '../../legal-person-type/dto/legal-person-type.dto';
import { JoinColumn, ManyToOne } from 'typeorm';
import { Municipality } from '../../municipality/entities/municipality.entity';

@ObjectType()
export class LegalPersonDto {
  /** Base fields */
  @Field(() => String, {
    description: GeneralMessages.fieldDescription('LegalPerson id'),
  })
  @AutoMap()
  id: string;

  @Field({
    description:
      'Código de la persona jurídica. Depende del tipo de registro al cual pertenezca.',
    nullable: true,
  })
  @AutoMap()
  registryCode?: string;

  @Field({
    description:
      'Iniciales de la persona jurídica. Ej. [ MINCONS, AICROS, etc ]',
    nullable: true,
  })
  @AutoMap()
  initials?: string;

  @Field({ description: 'Nombre completo de la persona jurídica.' })
  @AutoMap()
  name: string;

  @Field({ description: 'Dirección donde está establecida.', nullable: true })
  @AutoMap()
  address?: string;

  @Field({ description: 'Persona titular.', nullable: true })
  @AutoMap()
  titular?: string;

  /** FK */
  @Field(() => LegalPersonRegistryDto, {
    description: 'Legal Person Registry',
  })
  @AutoMap()
  legalPersonRegistry: LegalPersonRegistryDto;

  @Field(() => LegalPersonTypeDto, {
    description: 'Legal Person Registry',
  })
  legalPersonType: LegalPersonTypeDto;

  @Field(() => LegalPersonDto, {
    description: 'Legal Person Registry',
    nullable: true,
  })
  attendedBy?: LegalPersonDto;

  @Field(() => [LegalPersonDto], {
    description: 'Legal Person Registry',
    nullable: true,
  })
  attendedByChildren?: LegalPersonDto[];

  /** Structure */
  @Field(() => LegalPersonDto, {
    description: 'Legal Person',
  })
  @AutoMap()
  legalParent?: LegalPersonDto;

  @Field(() => [LegalPersonDto], {
    description: 'Legal Person Children',
  })
  @AutoMap()
  legalChildren: LegalPersonDto[];

  @Field(() => Municipality, {
    description: 'Municipio de residencia.',
    nullable: true,
  })
  municipality?: Municipality;

  @Field(() => Int)
  equipmentCount?: number; // Campo adicional para la cantidad de Equipment
}
