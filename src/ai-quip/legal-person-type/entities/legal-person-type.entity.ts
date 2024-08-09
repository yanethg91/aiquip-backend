import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from '@nestjs/class-validator';
import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';

@ObjectType()
@Entity()
export class LegalPersonType extends CBaseEntity {
  @Column({ type: 'varchar' })
  @Index()
  @Field({ description: 'Código único.' })
  @AutoMap()
  @IsNotEmpty()
  code: string;

  @Column({ type: 'varchar' })
  @Index()
  @Field({ description: 'Tipo de estructura organizativa. [OACE, OSDE, ect].' })
  @AutoMap()
  @IsNotEmpty()
  initials: string;

  @Column({ type: 'varchar' })
  @Field({
    description: 'Nombre completo del tipo de estructura organizativa.',
  })
  @AutoMap()
  @IsNotEmpty()
  name: string;

  @OneToMany(() => LegalPerson, (r) => r.legalPersonType, { cascade: true })
  @Field(() => [LegalPerson], {
    nullable: true,
    description: 'Resgistro público de personas jurídicas.',
  })
  @AutoMap()
  legalPeople?: LegalPerson[];

  @Column({ type: 'int', name: 'migration_id', nullable: true })
  @Index()
  @AutoMap()
  migrationId: number;
}
