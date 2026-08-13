import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { FuelType } from '../../fuel-type/entities/fuel-type.entity';

@ObjectType()
@Entity({ name: 'fuel' })
export class Fuel extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    unique: true,
    nullable: false,
  })
  @Field({ description: 'Nombre del combustible', nullable: false })
  @AutoMap()
  name: string;

  @ManyToOne(() => FuelType, { eager: true, nullable: false })
  @JoinColumn({ name: 'fuel_type_id' })
  @Field(() => FuelType, {
    description: 'Tipo de combustible',
    nullable: false,
  })
  @AutoMap()
  fuelType: FuelType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  @Field({ description: 'Número de octano / referencia', nullable: true })
  @AutoMap()
  octaneRating: string;
}
