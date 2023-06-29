import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '../../../config/base-entity/base.entity';
import { Column, Entity, Index } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { MachinaryTypeRules } from 'src/config/rules/machinary-type.rules';

@ObjectType()
@Entity({ name: 'machinarytype' })
export class MachinaryType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: MachinaryTypeRules.nameUnique,
    nullable: MachinaryTypeRules.nameNull,
    length: MachinaryTypeRules.nameLength,
  })
  @Index()
  @Field({
    description: 'Nombre completo del tipo de maquinaria',
  })
  @AutoMap()
  name: string;
}
