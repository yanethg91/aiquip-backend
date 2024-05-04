import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { EngineTypeRules } from '../../../config/rules/engine-type.rules';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'fuel-type' })
export class FuelType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: true,
    length: 100,
    nullable: false,
  })
  @Field({
    description: 'Nombre',
    nullable: false,
  })
  @AutoMap()
  name: string;
}
