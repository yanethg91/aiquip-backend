import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { Column, Entity } from 'typeorm';
import { CurrentSituationRules } from '../../../config/rules/current-situation.rules';

@ObjectType()
@Entity({ name: 'current_situation' })
export class CurrentSituation extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: CurrentSituationRules.nameUnique,
    length: CurrentSituationRules.nameLength,
    nullable: CurrentSituationRules.nameNull,
  })
  @Field({
    description: 'Nombre completo de la situación.',
    nullable: CurrentSituationRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    unique: CurrentSituationRules.initialsUnique,
    length: CurrentSituationRules.initialsLength,
    nullable: CurrentSituationRules.initialsNull,
  })
  @Field({
    description: 'Siglas de la situación.',
    nullable: CurrentSituationRules.initialsNull,
  })
  @AutoMap()
  initials: string;
}
