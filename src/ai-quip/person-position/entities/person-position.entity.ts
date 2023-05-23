import { AutoMap } from '@automapper/classes';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { CBaseEntity } from 'src/config/base-entity/base.entity';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'personposition' })
export class PersonPosition extends CBaseEntity {
  @Column({ type: 'varchar', unique: true, length: 100 })
  @Field({ description: 'Nombre completo de la persona.' })
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 100 })
  @Field({
    description: 'Cargo que ocupa la persona.',
    nullable: true,
  })
  @AutoMap()
  position?: string;
}
