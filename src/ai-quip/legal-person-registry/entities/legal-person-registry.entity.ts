import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from '@nestjs/class-validator';
import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';

@ObjectType()
@Entity({ name: 'legal_person_registry' })
export class LegalPersonRegistry extends CBaseEntity {
  @Column({ type: 'varchar' })
  @Index()
  @Field({
    description: 'Iniciales de cada registro. Ej. REEUP, REUCO, REEANE, etc.',
  })
  @AutoMap()
  @IsNotEmpty()
  initials: string;

  @Column({ type: 'varchar' })
  @Field({ description: 'Nombre completo del registro público.' })
  @AutoMap()
  @IsNotEmpty()
  name: string;

  @OneToMany(() => LegalPerson, (r) => r.legalPersonRegistry, { cascade: true })
  @Field(() => [LegalPerson], {
    nullable: true,
    description: 'Resgistro público de personas jurídicas.',
  })
  legalPeople?: LegalPerson[];
}
