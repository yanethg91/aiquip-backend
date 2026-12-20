import { Field, ID, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { LegalPerson } from '../../legal-person/legal-person.entity';

/** Persona y cargo (RF-NOM-02): nombre, cargo, entidad a la que pertenece. */
@ObjectType('PersonPosition')
@Entity({ name: 'person_positions' })
export class PersonPosition {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  name: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  position: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  email: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  phone: string;

  @Column('boolean', { nullable: true })
  @Field(() => Boolean, { nullable: true })
  visible: boolean;

  @ManyToOne(() => LegalPerson, { nullable: true })
  @JoinColumn({ name: 'legalPersonId' })
  @Field(() => LegalPerson, { nullable: true })
  legalPerson: LegalPerson;
}
