import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, JoinColumn, OneToMany } from 'typeorm';
import { PersonPositionRules } from '../../../config/rules/person-position.rules';
import { RequestsForTechnicalDowngradesRules } from '../../../config/rules/requests-for-technical-downgrades.rules';
import { RequestsForTechnicalDowngrades } from '../../requests-for-technical-downgrades/entities/requests-for-technical-downgrades.entity';

@ObjectType()
@Entity({ name: 'person_position' })
export class PersonPosition extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: PersonPositionRules.nameUnique,
    length: PersonPositionRules.nameLength,
    nullable: PersonPositionRules.nameNull,
  })
  @Field({
    description: 'Nombre completo de la persona.',
    nullable: PersonPositionRules.nameNull,
  })
  @AutoMap()
  name: string;

  @Column({
    type: 'varchar',
    length: PersonPositionRules.positionLength,
    unique: PersonPositionRules.positionUnique,
    nullable: PersonPositionRules.positionNull,
  })
  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: PersonPositionRules.positionNull,
  })
  @AutoMap()
  position: string;

  //Request For Technical Downgrades Relations
  //MadeBy
  @OneToMany(
    () => RequestsForTechnicalDowngrades,
    (requestForTechnicalDowngradeMadeBy) =>
      requestForTechnicalDowngradeMadeBy.madeBy,
  )
  @JoinColumn({ name: 'requestForTechnicalDowngradeMadeBy' })
  @Field(() => RequestsForTechnicalDowngrades, {
    description: 'Relación de confección.',
    nullable: true,
  })
  @AutoMap()
  requestForTechnicalDowngradeMadeBy: RequestsForTechnicalDowngrades[];

  //ApprovedBy
  @OneToMany(
    () => RequestsForTechnicalDowngrades,
    (requestForTechnicalDowngradeApprovedBy) =>
      requestForTechnicalDowngradeApprovedBy.approvedBy,
  )
  @JoinColumn({ name: 'requestForTechnicalDowngradeApprovedBy' })
  @Field(() => RequestsForTechnicalDowngrades, {
    description: 'Relación de aprobación.',
    nullable: true,
  })
  @AutoMap()
  requestForTechnicalDowngradeApprovedBy: RequestsForTechnicalDowngrades[];
}
