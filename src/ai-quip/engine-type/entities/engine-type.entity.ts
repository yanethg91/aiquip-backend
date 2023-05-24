import { AutoMap } from '@automapper/classes';
import { ObjectType, Field } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'enginetype' })
export class EngineType extends CBaseEntity {
  @Column({ type: 'varchar', unique: true, length: 100 })
  @Field({ description: 'Nombre completo del motor.' })
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 50 })
  @Field({ description: 'Iniciales del motor.' })
  @AutoMap()
  initials: string;
}
