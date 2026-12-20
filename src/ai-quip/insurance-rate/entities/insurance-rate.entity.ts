import { Field, ObjectType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

@ObjectType()
@Entity({ name: 'insurance_rate' })
export class InsuranceRate extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único de la tasa de seguro', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre de la tasa de seguro', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field(() => Number, { description: 'Tasa (ej: 0.03 = 3%)', nullable: false })
  @AutoMap()
  rate: number;

  @Column({ type: 'date', nullable: false })
  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;
}
