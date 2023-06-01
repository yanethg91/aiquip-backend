import { AutoMap } from '@automapper/classes';
import { ObjectType, Field, InputType } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { EquipmentGroupRules } from 'src/config/rules/equipment-group.rules';
import { Entity, Column, OneToMany } from 'typeorm';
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
