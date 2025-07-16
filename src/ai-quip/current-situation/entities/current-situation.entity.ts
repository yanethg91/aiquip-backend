import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, OneToMany } from 'typeorm';
import { CurrentSituationRules } from '../../../config/rules/current-situation.rules';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';
import { CurrentSituationTemp } from '../../current-situation-temp/entities/current-situation-temp.entity';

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

  @OneToMany(() => Equipment, (e) => e.currentSituation, { cascade: true })
  @Field(() => [Equipment], { description: 'Equipos' })
  @AutoMap()
  equipment: Equipment[];

  @OneToMany(
    () => CurrentSituationTemp,
    (cst: CurrentSituationTemp) => cst.currentSituation,
    { cascade: true },
  )
  @Field(() => [CurrentSituationTemp], {
    description: 'Situaciones actuales temporales',
  })
  @AutoMap()
  currentSituationTemp?: CurrentSituationTemp[];
}
