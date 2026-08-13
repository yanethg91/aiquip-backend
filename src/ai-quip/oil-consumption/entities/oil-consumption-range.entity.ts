import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { OilConsumptionTable } from './oil-consumption-table.entity';

@ObjectType()
@Entity({ name: 'oil-consumption-range' })
export class OilConsumptionRange extends CBaseEntity {
  @Column({ type: 'uuid', nullable: false })
  @Field(() => String, { description: 'ID de la tabla de consumo' })
  consumptionTableId: string;

  @ManyToOne(() => OilConsumptionTable, (table) => table.ranges, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'consumptionTableId' })
  consumptionTable: OilConsumptionTable;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, {
    description: 'Potencia inferior (HP)',
    nullable: false,
  })
  @AutoMap()
  powerInferior: number;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, {
    description: 'Potencia superior (HP)',
    nullable: false,
  })
  @AutoMap()
  powerSuperior: number;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, {
    description: 'Valor de consumo (L/h)',
    nullable: false,
  })
  @AutoMap()
  consumptionValue: number;
}
