import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'tax_type' })
export class TaxType extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único del tipo de impuesto', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre del impuesto', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field(() => Number, {
    description: 'Monto anual del impuesto',
    nullable: false,
  })
  @AutoMap()
  annualAmount: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;
}
