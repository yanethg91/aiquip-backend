import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { EquipmentGroup } from 'src/ai-quip/equipment-group/entities/equipment-group.entity';
import { CBaseEntity } from '@ai-package/nest-common';
import { EquipmentTypeRules } from 'src/config/rules/equipment-type.rules';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';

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

  @OneToMany(() => EquipmentClassifier, (e) => e.equipmentType, {
    cascade: true,
  })
  @Field(() => [EquipmentClassifier], {
    description: 'Clasificador de Equipos',
  })
  @AutoMap()
  classifier?: EquipmentClassifier[];
}
