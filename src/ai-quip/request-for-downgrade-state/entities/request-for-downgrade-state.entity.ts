import { ObjectType, Field } from '@nestjs/graphql';
import { Column, Entity, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { RequestForDowngradeStateRules } from '../../../config/rules/request-for-downgrade-state.rules';
import { RequestsForTechnicalDowngrades } from '../../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';

@ObjectType()
@Entity({ name: 'request-for-downgrade-state' })
export class RequestForDowngradeState extends CBaseEntity {
  //Name
  @Column({
    type: 'varchar',
    unique: RequestForDowngradeStateRules.nameUnique,
    length: RequestForDowngradeStateRules.nameLength,
    nullable: RequestForDowngradeStateRules.nameNull,
  })
  @Field({
    description: RequestForDowngradeStateRules.nameDescription,
    nullable: RequestForDowngradeStateRules.nameNull,
  })
  @AutoMap()
  name: string;

  //RequestForTechnicalDowngrade-Relation
  @OneToMany(() => RequestsForTechnicalDowngrades, (techD) => techD.state)
  @Field(() => [RequestsForTechnicalDowngrades], {
    description: RequestForDowngradeStateRules.techRequestRelation,
  })
  @AutoMap()
  requestsForTechnicalDowngrades: RequestsForTechnicalDowngrades[];

  //RequestsForTransfersDowngrades-Relation
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (transferDD) => transferDD.state,
  )
  @Field(() => [RequestsForTransfersDowngrades], {
    description: RequestForDowngradeStateRules.transferRequestRelation,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];
}
