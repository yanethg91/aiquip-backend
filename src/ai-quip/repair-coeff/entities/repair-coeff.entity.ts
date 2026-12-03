import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

export enum RepairCategory {
  TERRESTRE = 'TERRESTRE',
  MARITIMO = 'MARITIMO',
}

registerEnumType(RepairCategory, {
  name: 'RepairCategory',
  description: 'Categoría de equipo para coeficiente de mantenimiento',
});

@ObjectType()
@Entity({ name: 'repair_coeff' })
export class RepairCoeff extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único del coeficiente', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre del coeficiente', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field(() => Number, {
    description: 'Valor del coeficiente (0.9 o 1.0)',
    nullable: false,
  })
  @AutoMap()
  value: number;

  @Column({
    type: 'enum',
    enum: RepairCategory,
    nullable: false,
  })
  @Field(() => RepairCategory, {
    description: 'Categoría: TERRESTRE o MARITIMO',
    nullable: false,
  })
  @AutoMap()
  category: RepairCategory;
}
