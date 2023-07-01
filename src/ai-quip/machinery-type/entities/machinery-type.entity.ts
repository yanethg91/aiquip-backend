import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { MachineryTypeRules } from 'src/config/rules/Machinery-type.rules';

@ObjectType()
@Entity({ name: 'machinery_type' })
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
    nullable: MachineryTypeRules.nameNull,
  })
  @AutoMap()
  name: string;
}
