import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { GreaseType } from '../../grease-type/entities/grease-type.entity';

@ObjectType()
@Entity({ name: 'grease' })
export class Grease extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    unique: true,
    nullable: false,
  })
  @Field({ description: 'Nombre de la grasa', nullable: false })
  @AutoMap()
  name: string;

  @ManyToOne(() => GreaseType, { eager: true, nullable: false })
  @JoinColumn({ name: 'grease_type_id' })
  @Field(() => GreaseType, {
    description: 'Tipo de grasa',
    nullable: false,
  })
  @AutoMap()
  greaseType: GreaseType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  @Field({ description: 'Fabricante', nullable: true })
  @AutoMap()
  manufacturer: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  @Field({ description: 'Número de parte / referencia', nullable: true })
  @AutoMap()
  partNumber: string;
}
