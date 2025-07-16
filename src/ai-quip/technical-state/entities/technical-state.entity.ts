import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { TechnicalStateRules } from '../../../config/rules/technical-state.rules';
import { Column, Entity, OneToMany } from 'typeorm';
import { Equipment } from '../../../ai-quip/equipment/entities/equipment.entity';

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

  @OneToMany(() => Equipment, (e) => e.technicalState, { cascade: true })
  @Field(() => [Equipment], { description: 'Equipos' })
  @AutoMap()
  equipment: Equipment[];
}
