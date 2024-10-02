import { ObjectType, Field, Int } from '@nestjs/graphql';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
} from 'typeorm';
import { LegalPerson } from '../../legal-person/entities/legal-person.entity';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'structure' })
export class Structure extends CBaseEntity {
  @OneToMany(() => Structure, (s) => s.parent, { cascade: true })
  @Field(() => [Structure], {
    description: 'Estructura inmediata superior.',
    nullable: true,
  })
  parentChildren?: Structure[];

  @ManyToOne(() => Structure, (s) => s.parentChildren, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'parent_id' })
  @Field(() => Structure, {
    description: 'Padre de la estructrura.',
    nullable: true,
  })
  @AutoMap()
  parent?: Structure;

  @Column({ type: 'varchar', name: 'parent_id', nullable: true })
  parentId?: string;

  @OneToMany(() => Structure, (s) => s.organization, { cascade: true })
  @Field(() => [Structure], {
    description: 'Organización superior a la cual pertenece.',
    nullable: true,
  })
  organizationChildren?: Structure[];

  @ManyToOne(() => Structure, (s) => s.organizationChildren, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'organization_id' })
  @Field(() => Structure, {
    description: 'Organismo al que pertenece la estructura.',
    nullable: true,
  })
  @AutoMap()
  organization?: Structure;

  @Column({ type: 'varchar', name: 'organization_id', nullable: true })
  organizationId?: string;

  @OneToMany(() => Structure, (s) => s.attendedBy, { cascade: true })
  @Field(() => [Structure], {
    description: 'Organización superior que la atiende.',
    nullable: true,
  })
  attendedByChildren?: Structure[];

  @ManyToOne(() => Structure, (structure) => structure.attendedByChildren)
  @JoinColumn({ name: 'attended_by_id' })
  @Field(() => Structure, {
    description: 'Organismo que atienda a la estructura.',
    nullable: true,
  })
  @AutoMap()
  attendedBy?: Structure;

  @Column({ type: 'varchar', name: 'attended_by_id', nullable: true })
  attendedById?: string;

  @OneToOne(() => LegalPerson, { nullable: false })
  @JoinColumn({ name: 'legal_person_id' })
  @Field(() => LegalPerson, {
    description:
      'Persona jurídica correspondiente a esta estructura organizativa.',
  })
  @AutoMap()
  legalPerson: LegalPerson;

  @Column({ type: 'varchar', name: 'legal_person_id' })
  legalPersonId: string;

  @Column({ type: 'int', name: 'migration_id', nullable: true })
  @Index()
  @Field(() => Int)
  @AutoMap()
  migrationId: number;
}
