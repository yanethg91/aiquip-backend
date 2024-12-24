import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';
import { RequestsForTransfersDowngradesRules } from '../../../config/rules/requests-for-transfers-downgrades.rules';

@ObjectType()
@Entity({ name: 'requests_for_transfers_downgrades' })
export class RequestsForTransfersDowngrades extends CBaseEntity {
  //RequestNumber
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.requestNumberUnique,
    nullable: RequestsForTransfersDowngradesRules.requestNumberNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.requestNumberDescription,
    nullable: RequestsForTransfersDowngradesRules.requestNumberNull,
  })
  @AutoMap()
  requestNumber: string;

  //InventaryNumber
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.inventaryNumberUnique,
    nullable: RequestsForTransfersDowngradesRules.inventaryNumberNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.inventaryNumberDescription,
    nullable: RequestsForTransfersDowngradesRules.inventaryNumberNull,
  })
  @AutoMap()
  inventaryNumber: string;

  //IssuingLegalPerson
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.issuingLegalPersonUnique,
    nullable: RequestsForTransfersDowngradesRules.issuingLegalPersonNull,
  })
  @Field({
    description:
      RequestsForTransfersDowngradesRules.issuingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.issuingLegalPersonNull,
  })
  @AutoMap()
  issuingLegalPerson: string;

  //ReceivingLegalPerson
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.receivingLegalPersonUnique,
    nullable: RequestsForTransfersDowngradesRules.receivingLegalPersonNull,
  })
  @Field({
    description:
      RequestsForTransfersDowngradesRules.receivingLegalPersonDescription,
    nullable: RequestsForTransfersDowngradesRules.receivingLegalPersonNull,
  })
  @AutoMap()
  receivingLegalPerson: string;

  //RequestDate
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.requestDateUnique,
    nullable: RequestsForTransfersDowngradesRules.requestDateNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.requestDateDescription,
    nullable: RequestsForTransfersDowngradesRules.requestDateNull,
  })
  @AutoMap()
  requestDate: string;

  //State
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.stateUnique,
    nullable: RequestsForTransfersDowngradesRules.stateNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.stateDescription,
    nullable: RequestsForTransfersDowngradesRules.stateNull,
  })
  @AutoMap()
  state: string;

  //TypeOfTranfer
  @Column({
    type: 'varchar',
    unique: RequestsForTransfersDowngradesRules.typeOfTransferUnique,
    nullable: RequestsForTransfersDowngradesRules.typeOfTransferNull,
  })
  @Field({
    description: RequestsForTransfersDowngradesRules.typeOfTranferDescription,
    nullable: RequestsForTransfersDowngradesRules.typeOfTransferNull,
  })
  @AutoMap()
  typeOfTransfer: string;
}
