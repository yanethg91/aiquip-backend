import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { Uom } from '../../../ai-quip/uom/entities/uom.entity';
import { CBaseEntity } from '@ai-package/nest-common';
import { UomSystemRules } from '../../../config/rules/uom-system.rules';

@ObjectType()
@Entity({ name: 'uom-system' })
export class UomSystem extends CBaseEntity {
  @Field(() => String, {
    description: 'UOM System name column',
    nullable: UomSystemRules.nameNullable,
  })
  @Index()
  @Column({
    length: UomSystemRules.nameLength,
    nullable: UomSystemRules.nameNullable,
    type: 'varchar',
  })
  @AutoMap()
  name: string;

  @Field(() => String, {
    description: 'UOM System initials column',
    nullable: UomSystemRules.initialsNullable,
    defaultValue: '',
  })
  @Index()
  @Column({
    length: UomSystemRules.initialsLength,
    nullable: UomSystemRules.initialsNullable,
    type: 'varchar',
    default: '',
  })
  @AutoMap()
  initials?: string;

  @Field(() => String, {
    description: 'UOM System description column',
    nullable: UomSystemRules.descriptionNullable,
    defaultValue: '',
  })
  @Column({
    length: UomSystemRules.descriptionLength,
    nullable: UomSystemRules.descriptionNullable,
    default: '',
  })
  @AutoMap()
  description?: string;

  // One To Many relation
  @OneToMany(() => Uom, (u) => u.uomSystem, {
    cascade: true,
    nullable: true,
  })
  @Field(() => [Uom], { nullable: true })
  @AutoMap()
  uuom: Uom[];
}
