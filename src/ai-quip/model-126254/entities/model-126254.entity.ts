import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Uom } from '../../uom/entities/uom.entity';

@ObjectType()
@Entity({ name: 'model-126254' })
export class Model126254 extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: true,
    length: 250,
    nullable: false,
  })
  @Field({
    description: 'Descripción',
    nullable: false,
  })
  @AutoMap()
  descripption: string;

  @ManyToOne(() => Uom, (u) => u.um, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'uom_id' })
  @Field(() => Uom, { description: 'UM', nullable: false })
  @AutoMap()
  uom: Uom;
}
