import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, OneToMany } from 'typeorm';
import { MachineryTypeRules } from '../../../config/rules/machinery-type.rules';
import { AutoMap } from '@automapper/classes';
import { CBaseEntity } from '@ai-package/nest-common';
import { EquipmentClassifier } from 'src/ai-quip/equipment-classifier/entities/equipment-classifier.entity';

@ObjectType()
@Entity({
  name: 'machinery_type',
})
export class MachineryType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: MachineryTypeRules.nameUnique,
    nullable: MachineryTypeRules.nameNull,
    length: MachineryTypeRules.nameLength,
  })
  @Index()
  @Field({
    description: 'Nombre completo del tipo de maquinaria',
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: MachineryTypeRules.codeUnique,
    nullable: MachineryTypeRules.codeNull,
    length: MachineryTypeRules.codeLength,
  })
  @Field({
    description: 'Codigo del tipo de maquinaria',
  })
  @AutoMap()
  code: string;

  @OneToMany(() => EquipmentClassifier, (e) => e.machineryType, {
    cascade: true,
  })
  @Field(() => [EquipmentClassifier], {
    description: 'Clasificador de Equipos',
  })
  @AutoMap()
  classifier: EquipmentClassifier[];
}
