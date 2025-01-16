import { ObjectType, Field } from '@nestjs/graphql';
import { Column, Entity, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { TransferDowngradeTypeRules } from '../../../config/rules/transfer-downgrade-type.rules';
import { AutoMap } from '@automapper/classes';
import { RequestsForTransfersDowngrades } from '../../requests-for-transfers-downgrades/entities/requests-for-transfers-downgrades.entity';

@ObjectType()
@Entity({ name: 'transfer-downgrade-type' })
export class TransferDowngradeType extends CBaseEntity {
  //Name
  @Column({
    type: 'varchar',
    unique: TransferDowngradeTypeRules.nameUnique,
    length: TransferDowngradeTypeRules.nameLength,
    nullable: TransferDowngradeTypeRules.nameNull,
  })
  @Field({
    description: TransferDowngradeTypeRules.nameDescription,
    nullable: TransferDowngradeTypeRules.nameNull,
  })
  @AutoMap()
  name: string;

  //RequestsForTransfersDowngrades-Relation
  @OneToMany(
    () => RequestsForTransfersDowngrades,
    (transfer) => transfer.typeOfTransfer,
  )
  @Field(() => [RequestsForTransfersDowngrades], {
    description: TransferDowngradeTypeRules.transferRequestRelation,
  })
  @AutoMap()
  requestsForTransfersDowngrades: RequestsForTransfersDowngrades[];
}
