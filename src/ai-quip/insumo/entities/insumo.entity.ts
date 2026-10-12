import { Field, Float, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, OneToMany } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { InsumoPrice } from './insumo-price.entity';
import { InsumoClassification } from './insumo-classification.enum';

registerEnumType(InsumoClassification, {
  name: 'InsumoClassification',
  description: 'Clasificación del insumo',
});

@ObjectType()
@Entity({ name: 'insumo' })
export class Insumo extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    nullable: false,
  })
  @Field({ description: 'Descripción del insumo', nullable: false })
  @AutoMap()
  description: string;

  @Column({
    type: 'enum',
    enum: InsumoClassification,
    nullable: false,
  })
  @Field(() => InsumoClassification, {
    description: 'Clasificación del insumo',
    nullable: false,
  })
  @AutoMap()
  classification: InsumoClassification;

  @AutoMap()
  @Field(() => Float, { description: 'Precio vigente', nullable: true })
  currentPrice: number | null;

  @OneToMany(() => InsumoPrice, (price) => price.insumo, {
    cascade: true,
    eager: false,
  })
  @Field(() => [InsumoPrice], {
    description: 'Historial de precios',
  })
  @AutoMap(() => [InsumoPrice])
  prices: InsumoPrice[];
}
