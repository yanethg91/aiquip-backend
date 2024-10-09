import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';
import { EngineTypeRules } from '../../../config/rules/engine-type.rules';

@ObjectType()
@Entity({ name: 'engine_type' })
export class EngineType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: EngineTypeRules.nameUnique,
    length: EngineTypeRules.nameLength,
    nullable: EngineTypeRules.nameNull,
  })
  @Field({ description: 'Nombre completo del motor.' })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: EngineTypeRules.initialsUnique,
    length: EngineTypeRules.initialsLength,
    nullable: EngineTypeRules.initialsNull,
  })
  @Field({ description: 'Iniciales del motor.' })
  @AutoMap()
  initials: string;
}
