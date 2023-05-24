import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'currentsituation' })
export class CurrentSituation extends CBaseEntity {
  @Column({ type: 'varchar', unique: true, length: 100 })
  @Field({ description: 'Nombre completo de la situación.' })
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 50 })
  @Field({ description: 'Siglas de la situación.' })
  @AutoMap()
  initials: string;
}
