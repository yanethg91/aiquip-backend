import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { TechnicalStateRules } from 'src/config/rules/technical-state.rules';
import { Column, Entity } from 'typeorm';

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
