import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { EngineTypeRules } from 'src/config/rules/engine-type.rules';
import { Column, Entity } from 'typeorm';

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
