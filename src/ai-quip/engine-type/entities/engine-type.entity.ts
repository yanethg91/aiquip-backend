import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, OneToMany } from 'typeorm';
import { EngineTypeRules } from '../../../config/rules/engine-type.rules';
import { EquipmentEngine } from '../../../ai-quip/equipment-content/equipment-engine/entities/equipment-engine.entity';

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

  //FK

  @OneToMany(() => EquipmentEngine, (engine) => engine.engineType)
  @Field(() => [EquipmentEngine], { description: 'Motores' })
  @AutoMap()
  engines: EquipmentEngine[];
}
