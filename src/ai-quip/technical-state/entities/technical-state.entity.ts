import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { TechnicalStateRules } from 'src/config/rules/technical-state.rules';
import { Entity, Column } from 'typeorm';

@ObjectType()
@Entity({ name: 'technical_state' })
export class TechnicalState extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: TechnicalStateRules.nameUnique,
    length: TechnicalStateRules.nameLength,
    nullable: TechnicalStateRules.nameNull,
  })
  @Field({
    description: 'Nombre completo del estado técnico',
    nullable: TechnicalStateRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: TechnicalStateRules.initialsUnique,
    length: TechnicalStateRules.initialsLength,
    nullable: TechnicalStateRules.initialsNull,
  })
  @Field({
    description: 'Siglas del estado técnico.',
    nullable: TechnicalStateRules.initialsNull,
  })
  @AutoMap()
  initials: string;
}
