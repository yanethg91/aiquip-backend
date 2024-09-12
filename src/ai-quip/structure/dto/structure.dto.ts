import { Field, Int, ObjectType } from '@nestjs/graphql';
import { AutoMap } from '@automapper/classes';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { Structure } from '../entities/structure.entity';

@ObjectType()
export class StructureDto {
  @Field(() => [Structure], {
    description: 'Estructura inmediata superior.',
    nullable: true,
  })
  parentChildren?: Structure[];

  @Field(() => Structure, {
    description: 'Estructuras inmediatas inferiores.',
    nullable: true,
  })
  @AutoMap()
  parent?: Structure;

  @Field(() => String)
  parentId?: string;

  @Field(() => [Structure], {
    description: 'Organización superior a la cual pertenece.',
    nullable: true,
  })
  organizationChildren?: Structure[];

  @Field(() => Structure, {
    description: 'Estructuras subordinadas a un organismo.',
    nullable: true,
  })
  @AutoMap()
  organization?: Structure;

  @Field(() => String)
  organizationId?: string;

  @Field(() => [Structure], {
    description: 'Organización superior que la atiende.',
    nullable: true,
  })
  attendedByChildren?: Structure[];

  @Field(() => Structure, {
    description: 'Estructuras atendidas.',
    nullable: true,
  })
  @AutoMap()
  attendedBy?: Structure;

  @Field(() => String)
  attendedById?: string;

  @Field(() => LegalPerson, {
    description:
      'Persona jurídica correspondiente a esta estructura organizativa.',
  })
  @AutoMap()
  legalPerson: LegalPerson;

  @Field(() => String)
  legalPersonId: string;

  @Field(() => Int)
  @AutoMap()
  migrationId: number;
}
