import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { LegalPerson } from '../legal-person/legal-person.entity';

/**
 * Estructura organizativa (RF-NOM-04): jerarquía UEB → empresa → OSDE →
 * organismo con organización y responsable de atención.
 */
@ObjectType('Structure')
@Entity({ name: 'structures' })
export class Structure {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  parentId: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  organizationId: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  attendedById: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @ManyToOne(() => LegalPerson, { nullable: true })
  @JoinColumn({ name: 'legalPersonId' })
  @Field(() => LegalPerson, { nullable: true })
  legalPerson: LegalPerson;
}

@ObjectType('PageMetaStructure')
export class PageMetaStructure {
  @Field(() => Number)
  totalItems: number;

  @Field(() => Number)
  totalPages: number;
}

/** Respuesta estilo nestjs-paginator que espera el cliente Apollo 'structure'. */
@ObjectType('StructurePaginated')
export class StructurePaginated {
  @Field(() => [Structure], { nullable: 'items' })
  items: Structure[];

  @Field(() => PageMetaStructure)
  meta: PageMetaStructure;
}
