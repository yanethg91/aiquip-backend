import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'mtp13_tires_batteries' })
@Index(['sigla', 'serialNumber'])
@Index(['sigla', 'status'])
export class Mtp13TireBattery extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 100, name: 'serial_number' })
  @Field({ description: 'Número de serie' })
  @AutoMap()
  serialNumber: string;

  @Column({ type: 'varchar', length: 10, name: 'type' })
  @Field({ description: 'Tipo: N (Nuevo), R (Recauchutado), U (Usado)' })
  @AutoMap()
  type: 'N' | 'R' | 'U';

  @Column({ type: 'date', name: 'installation_date' })
  @Field({ description: 'Fecha de instalación' })
  @AutoMap()
  installationDate: Date;

  @Column({ type: 'varchar', length: 200, name: 'installation_reason' })
  @Field({ description: 'Motivo de la instalación' })
  @AutoMap()
  installationReason: string;

  @Column({ type: 'date', name: 'removal_date', nullable: true })
  @Field({ description: 'Fecha de retiro', nullable: true })
  @AutoMap()
  removalDate?: Date;

  @Column({
    type: 'varchar',
    length: 200,
    name: 'removal_reason',
    nullable: true,
  })
  @Field({ description: 'Motivo del retiro', nullable: true })
  @AutoMap()
  removalReason?: string;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'duration_km',
    nullable: true,
  })
  @Field(() => Int, { description: 'Duración en km', nullable: true })
  @AutoMap()
  durationKm?: number;

  @Column({
    type: 'decimal',
    precision: 12,
    scale: 2,
    name: 'duration_liters',
    nullable: true,
  })
  @Field(() => Int, { description: 'Duración en litros', nullable: true })
  @AutoMap()
  durationLiters?: number;

  @Column({ type: 'varchar', length: 20, default: 'INSTALLED', name: 'status' })
  @Field({
    description: 'Estado: INSTALLED, REMOVED',
    defaultValue: 'INSTALLED',
  })
  @AutoMap()
  status: 'INSTALLED' | 'REMOVED';
}
