import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { EquipmentGroup } from 'src/ai-quip/equipment-group/entities/equipment-group.entity';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { EquipmentTypeRules } from 'src/config/rules/equipment-type.rules';
import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({ name: 'equipment_type' })
export class EquipmentType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: EquipmentTypeRules.nameUnique,
    length: EquipmentTypeRules.nameLength,
    nullable: EquipmentTypeRules.nameNull,
  })
  @Field({
    description: 'Nombre completo del tipo de equipo.',
    nullable: EquipmentTypeRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: EquipmentTypeRules.initialsUnique,
    length: EquipmentTypeRules.initialsLength,
    nullable: EquipmentTypeRules.initialsNull,
    default: 'a',
  })
  @Field({
    description: 'Iniciales del tipo de equipo.',
    nullable: EquipmentTypeRules.initialsNull,
  })
  @AutoMap()
  initials: string;

  @Column({
    type: 'varchar',
    unique: EquipmentTypeRules.codeUnique,
    length: EquipmentTypeRules.codeLength,
    nullable: EquipmentTypeRules.codeNull,
  })
  @Field({
    description: 'Código del tipo de equipo.',
    nullable: EquipmentTypeRules.codeNull,
  })
  @AutoMap()
  code: string;

  @ManyToOne(() => EquipmentGroup, (g) => g.equipmentTypes, {
    onDelete: 'CASCADE',
    nullable: EquipmentTypeRules.equipmentgroupNull,
  })
  @JoinColumn({ name: 'equipmentgroup_id' })
  @Field(() => EquipmentGroup, {
    description: 'EquipmentGroup',
    nullable: EquipmentTypeRules.equipmentgroupNull,
  })
  @AutoMap()
  equipmentGroup: EquipmentGroup;
}
