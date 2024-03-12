import { CBaseEntity, NotNumberStringValidator } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsNotEmpty, Validate } from '@nestjs/class-validator';
import { Field, ObjectType } from '@nestjs/graphql';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Tree,
  TreeChildren,
  TreeParent
} from 'typeorm';
import { LegalPersonRegistry } from '../../legal-person-registry/entities/legal-person-registry.entity';
import { LegalPersonType } from '../../legal-person-type/entities/legal-person-type.entity';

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


}
