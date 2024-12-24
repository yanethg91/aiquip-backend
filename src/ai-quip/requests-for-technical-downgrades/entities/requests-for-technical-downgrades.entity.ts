import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';

@ObjectType()
@Entity({ name: 'requests_for_technical_downgrades' })
export class RequestsForTechnicalDowngrades extends CBaseEntity {
  //InventaryNumber
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.inventaryNumberUnique,
    nullable: RequestsForTechnicalDowngradesRules.inventaryNumberNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.inventaryNumberDescription,
    nullable: RequestsForTechnicalDowngradesRules.inventaryNumberNull,
  })
  @AutoMap()
  inventaryNumber: string;

  //LegalPersonCode
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.legalPersonCodeUnique,
    nullable: RequestsForTechnicalDowngradesRules.legalPersonCodeNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.legalPersonCodeDescription,
    nullable: RequestsForTechnicalDowngradesRules.legalPersonCodeNull,
  })
  @AutoMap()
  legalPersonCode: string;

  //LegalPersonName
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.legalPersonNameUnique,
    nullable: RequestsForTechnicalDowngradesRules.legalPersonNameNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.legalPersonNameDescription,
    nullable: RequestsForTechnicalDowngradesRules.legalPersonNameNull,
  })
  @AutoMap()
  legalPersonName: string;

  //Province
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.provinceUnique,
    nullable: RequestsForTechnicalDowngradesRules.provinceNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.provinceDescription,
    nullable: RequestsForTechnicalDowngradesRules.provinceNull,
  })
  @AutoMap()
  province: string;

  //RequestDate
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.requestDateUnique,
    nullable: RequestsForTechnicalDowngradesRules.requestDateNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.requestDateDescription,
    nullable: RequestsForTechnicalDowngradesRules.requestDateNull,
  })
  @AutoMap()
  requestDate: string;

  //State
  @Column({
    type: 'varchar',
    unique: RequestsForTechnicalDowngradesRules.stateUnique,
    nullable: RequestsForTechnicalDowngradesRules.stateNull,
  })
  @Field({
    description: RequestsForTechnicalDowngradesRules.stateDesciption,
    nullable: RequestsForTechnicalDowngradesRules.stateNull,
  })
  @AutoMap()
  state: string;
}
