import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from '@nestjs/class-validator';
import { Field, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  Tree,
  TreeChildren,
  TreeParent,
} from 'typeorm';
import { LegalPersonType } from '../../legal-person-type/entities/legal-person-type.entity';
import { CBaseEntity, NotNumberStringValidator } from '@ai-package/nest-common';
import { LegalPersonRegistry } from '../../legal-person-registry/entities/legal-person-registry.entity';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';

@ObjectType()
@Tree('closure-table', {
  closureTableName: 'legal_person_hierarchical',
  ancestorColumnName: () => 'parent_id',
  descendantColumnName: () => 'child_id',
})
@Entity({ name: 'legal_person' })
export class LegalPerson extends CBaseEntity {
  /** Base fields */

  @Column({ type: 'varchar', default: '-', nullable: false })
  @Index()
  @Field({
    description:
      'Iniciales de la persona jurídica. Ej. [ MINCONS, AICROS, etc ]',
    nullable: false,
  })
  @AutoMap()
  @Validate(NotNumberStringValidator)
  initials: string;

  @Column({ type: 'varchar' })
  @Field({ description: 'Nombre completo de la persona jurídica.' })
  @AutoMap()
  @IsNotEmpty()
  @Validate(NotNumberStringValidator)
  name: string;

  @Column({ type: 'varchar', default: '-' })
  @Field({ description: 'Dirección donde está establecida.', nullable: true })
  @AutoMap()
  address?: string;

  @Column({ type: 'varchar', default: '-' })
  @Field({ description: 'Persona titular.', nullable: true })
  @AutoMap()
  titular?: string;

  /** FK */

  @ManyToOne(() => LegalPersonRegistry, (l) => l.legalPeople, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'legal_person_registry_id' })
  @Field(() => LegalPersonRegistry, {
    description: 'Registro Público al cual pertenece.',
  })
  @AutoMap()
  legalPersonRegistry: LegalPersonRegistry;

  @ManyToOne(() => LegalPersonType, (l) => l.legalPeople, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'legal_person_type_id' })
  @Field(() => LegalPersonType, {
    description: 'Tipo de personas jurídicas. [OACE, OSDE, UEB, etc].',
  })
  @AutoMap()
  legalPersonType: LegalPersonType;

  @ManyToOne(() => LegalPerson, (l) => l.attendedByChildren, {
    onDelete: 'CASCADE',
    nullable: true,
  })
  @JoinColumn({ name: 'attended_by' })
  @Field(() => LegalPersonType, {
    description: 'Atendido Por',
    nullable: true,
  })
  @AutoMap()
  attendedBy?: LegalPerson;

  @OneToMany(() => LegalPerson, (r) => r.attendedBy, { cascade: true })
  @Field(() => [LegalPerson], {
    nullable: true,
    description: 'Resgistro público de personas jurídicas.',
  })
  @AutoMap()
  attendedByChildren?: LegalPerson[];

  /** Structure */

  @TreeParent({ onDelete: 'CASCADE' })
  @JoinColumn({ name: 'legal_parent' })
  @Field(() => LegalPerson, {
    nullable: true,
  })
  @AutoMap()
  legalParent: LegalPerson;

  @TreeChildren({ cascade: true })
  @Field(() => [LegalPerson], {
    nullable: 'itemsAndList',
    description: 'Tree children',
  })
  @AutoMap()
  legalChildren: LegalPerson[];

  @OneToMany(() => Equipment, (e) => e.legalPerson, { cascade: true })
  @Field(() => Equipment, {
    nullable: true,
    description: 'Equipos pertenecientes a la Entidad',
  })
  @AutoMap()
  equipment?: Equipment[];
}
