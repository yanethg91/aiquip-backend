import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { EquipmentGroupRules } from '../../../config/rules/equipment-group.rules';
import { Column, Entity, OneToMany } from 'typeorm';
import { EquipmentType } from '../../equipment-type/entities/equipment-type.entity';

@ObjectType()
@Entity({ name: 'equipment_group' })
export class EquipmentGroup extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: EquipmentGroupRules.codeUnique,
    length: EquipmentGroupRules.codeLength,
    nullable: EquipmentGroupRules.codeNull,
  })
  @Field({
    description: 'Código correspondiente grupo de equipos.',
    nullable: EquipmentGroupRules.nameNull,
  })
  @AutoMap()
  code: string;

  @Column({
    type: 'varchar',
    unique: EquipmentGroupRules.nameUnique,
    length: EquipmentGroupRules.nameLength,
    nullable: EquipmentGroupRules.nameNull,
  })
  @Field({
    description: 'Nombre  del grupo de equipos.',
    nullable: EquipmentGroupRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: EquipmentGroupRules.initialsUnique,
    length: EquipmentGroupRules.initialsLength,
    nullable: EquipmentGroupRules.initialsNull,
  })
  @Field({
    description: 'Siglas  del grupo de equipos.',
    nullable: EquipmentGroupRules.initialsNull,
  })
  @AutoMap()
  initials: string;

  @OneToMany(() => EquipmentType, (t) => t.equipmentGroup, { cascade: true })
  @Field(() => [EquipmentType], { description: 'tipos de equipo' })
  @AutoMap()
  equipmentTypes: EquipmentType[];
}
