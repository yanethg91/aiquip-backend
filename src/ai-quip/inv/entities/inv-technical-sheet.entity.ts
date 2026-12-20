import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'inv_technical_sheet' })
@Index(['entityCode', 'sigla'])
export class InvTechnicalSheet extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'jsonb', name: 'base_parameters', nullable: true })
  @Field({ description: 'Parámetros del equipo base', nullable: true })
  @AutoMap()
  baseParameters?: any;

  @Column({ type: 'varchar', length: 100, name: 'motor_brand', nullable: true })
  @Field({ description: 'Marca del motor', nullable: true })
  @AutoMap()
  motorBrand?: string;

  @Column({ type: 'varchar', length: 100, name: 'motor_model', nullable: true })
  @Field({ description: 'Modelo del motor', nullable: true })
  @AutoMap()
  motorModel?: string;

  @Column({ type: 'integer', name: 'motor_power', nullable: true })
  @Field({ description: 'Potencia del motor (HP)', nullable: true })
  @AutoMap()
  motorPower?: number;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'motor_serial',
    nullable: true,
  })
  @Field({ description: 'Número de serie del motor', nullable: true })
  @AutoMap()
  motorSerial?: string;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 3,
    name: 'consumption_index',
    default: 0,
  })
  @Field({ description: 'Índice de consumo teórico', defaultValue: 0 })
  @AutoMap()
  consumptionIndex: number;

  @Column({ type: 'varchar', length: 50, name: 'complexity', nullable: true })
  @Field({ description: 'Complejidad del equipo', nullable: true })
  @AutoMap()
  complexity?: string;
}
