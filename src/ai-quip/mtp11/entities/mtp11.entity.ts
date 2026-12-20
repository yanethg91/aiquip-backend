import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'mtp11_fuel_logbook' })
@Index(['sigla', 'date'], { unique: true })
export class Mtp11FuelLogbook extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'date', name: 'record_date' })
  @Field({ description: 'Fecha del registro' })
  @AutoMap()
  date: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'fuel_supplied' })
  @Field(() => Int, { description: 'Combustible suministrado (litros)' })
  @AutoMap()
  fuelSupplied: number;

  @Column({ type: 'varchar', length: 20, name: 'fuel_type' })
  @Field({ description: 'Tipo de combustible: DIESEL, GASOLINE' })
  @AutoMap()
  fuelType: 'DIESEL' | 'GASOLINE';

  @Column({ type: 'varchar', length: 100, name: 'supplier', nullable: true })
  @Field({ description: 'Proveedor', nullable: true })
  @AutoMap()
  supplier?: string;

  @Column({ type: 'text', name: 'observations', nullable: true })
  @Field({ description: 'Observaciones', nullable: true })
  @AutoMap()
  observations?: string;
}
