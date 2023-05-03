import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, Index, Unique } from 'typeorm';
import { CBaseEntity } from '../../../config/base-entity/base.entity';
import { AutoMap } from '@automapper/classes';
@ObjectType()
@Entity({
  name: 'tag',
})
@Unique(['name'])
export class Tag extends CBaseEntity {
  @Index()
  @Field(() => String, { description: 'Tag name column' })
  @Column()
  @AutoMap()
  name: string;
}
