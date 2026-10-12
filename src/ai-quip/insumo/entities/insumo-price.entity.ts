import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { Insumo } from './insumo.entity';

@ObjectType()
@Entity({ name: 'insumo_price' })
export class InsumoPrice extends CBaseEntity {
  @ManyToOne(() => Insumo, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'insumo_id' })
  @Field(() => Insumo, {
    description: 'Insumo al que pertenece',
  })
  insumo: Insumo;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, { description: 'Valor del precio', nullable: false })
  @AutoMap()
  price: number;

  @Column({ type: 'date', nullable: false })
  @Field(() => String, {
    description: 'Fecha desde la cual rige el precio',
    nullable: false,
  })
  @AutoMap()
  startDate: string;

  @Column({ type: 'boolean', nullable: false, default: true })
  @Field(() => Boolean, {
    description: 'Indica si es el precio vigente',
    nullable: false,
  })
  @AutoMap()
  isCurrent: boolean;
}
