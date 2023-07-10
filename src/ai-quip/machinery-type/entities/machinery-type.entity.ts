import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index } from 'typeorm';
import { MachineryTypeRules } from '../../../config/rules/machinery-type.rules';
import { AutoMap } from '@automapper/classes';
import { CBaseEntity } from '@ai-package/nest-common';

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
}
