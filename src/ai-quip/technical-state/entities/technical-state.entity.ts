import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { Entity, Column } from 'typeorm';

@ObjectType()
@Entity({ name: 'technicalstate' })
export class TechnicalState extends CBaseEntity {
  @Column({ type: 'varchar', unique: true, length: 100 })
  @Field({ description: 'Nombre completo del estado técnico' })
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 50 })
  @Field({
    description: 'Siglas del estado técnico.',
  })
  @AutoMap()
  initials: string;
}
