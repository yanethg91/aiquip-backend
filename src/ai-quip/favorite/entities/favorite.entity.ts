import { ObjectType, Field, Int } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'favorite' })
export class Favorite extends CBaseEntity {
  @Column({ type: 'boolean', default: false })
  @Field()
  @AutoMap()
  default: boolean;

  @Column({ type: 'boolean', default: false })
  @Field()
  @AutoMap()
  public: boolean;

  @Column({ type: 'varchar', length: 5000, nullable: false })
  @Field()
  @AutoMap()
  filterBy: string;

  @Column({ type: 'varchar', length: 5000, nullable: false })
  @Field()
  @AutoMap()
  groupBy: string;

  @Column({ type: 'varchar', length: 250, nullable: false })
  @Field()
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 250, nullable: false, default: 'public' })
  @Field()
  @AutoMap()
  user: string;
}
