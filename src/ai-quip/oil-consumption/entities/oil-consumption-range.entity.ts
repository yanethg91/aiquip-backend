import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { OilConsumptionTable } from './oil-consumption-table.entity';

@ObjectType()
@Entity({ name: 'oil_consumption_range' })
export class OilConsumptionRange extends CBaseEntity {
  @ManyToOne(() => OilConsumptionTable, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'consumption_table_id' })
  @Field(() => OilConsumptionTable, {
    description: 'Tabla de consumo a la que pertenece',
  })
  consumptionTable: OilConsumptionTable;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, {
    description: 'Potencia inferior del rango',
    nullable: false,
  })
  @AutoMap()
  powerInferior: number;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, {
    description: 'Potencia superior del rango',
    nullable: false,
  })
  @AutoMap()
  powerSuperior: number;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, {
    description: 'Valor de consumo para este rango',
    nullable: false,
  })
  @AutoMap()
  consumptionValue: number;
}
