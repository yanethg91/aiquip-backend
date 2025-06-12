import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { CurrentSituation } from '../../current-situation/entities/current-situation.entity';
import { Entity, ManyToOne, OneToMany } from 'typeorm';
import { AutoMap } from '@automapper/classes';
import { Equipment } from '../../equipment/entities/equipment.entity';

@Entity({ name: 'current_situation_temp' })
@ObjectType()
export class CurrentSituationTemp extends CBaseEntity {
  @ManyToOne(
    () => CurrentSituation,
    (cs: CurrentSituation) => cs.currentSituationTemp,
  )
  @Field(() => CurrentSituation, { description: 'Situación actual' })
  @AutoMap()
  currentSituation: CurrentSituation;

  @OneToMany(() => Equipment, (e: Equipment) => e.currentSituationTemp)
  @Field(() => [Equipment], { description: 'Equipos', nullable: true })
  @AutoMap()
  equipments?: Equipment[];
}
