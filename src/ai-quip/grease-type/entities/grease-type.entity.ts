import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'grease-type' })
export class GreaseType extends CBaseEntity {
  @Column({
    type: 'varchar',
    unique: true,
    length: 100,
    nullable: false,
  })
  @Field({ description: 'Nombre', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
