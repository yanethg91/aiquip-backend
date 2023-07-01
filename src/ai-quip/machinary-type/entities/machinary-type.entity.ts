import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { MachineryTypeRules } from 'src/config/rules/machinery-type.rules';

@ObjectType()
@Entity({ name: 'machinarytype' })
export class MachinaryType extends CBaseEntity {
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
