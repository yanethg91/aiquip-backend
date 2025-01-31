import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Uom } from '../../uom/entities/uom.entity';
import { Model126254Rules } from '../../../config/rules/model-126254.rules';

@ObjectType()
@Entity({ name: 'model-126254' })
export class Model126254 extends CBaseEntity {
  //Item
  @Column({
    type: 'varchar',
    unique: Model126254Rules.itemUnique,
    nullable: Model126254Rules.itemNull,
  })
  @Field({
    nullable: Model126254Rules.itemNull,
    description: Model126254Rules.itemDescription,
  })
  @AutoMap()
  item: string;

  //Description
  @Column({
    type: 'varchar',
    unique: Model126254Rules.descriptionUnique,
    length: Model126254Rules.descriptionLength,
    nullable: Model126254Rules.descriptionNull,
  })
  @Field({
    nullable: Model126254Rules.descriptionNull,
    description: Model126254Rules.descriptionDescription,
  })
  @AutoMap()
  description: string;

  //UM
  @ManyToOne(() => Uom, (u) => u.um, {
    nullable: Model126254Rules.umNull,
  })
  @JoinColumn({ name: 'uom_id' })
  @Field(() => Uom, {
    description: Model126254Rules.umDescription,
    nullable: Model126254Rules.umNull,
  })
  @AutoMap()
  uom: Uom;
}
