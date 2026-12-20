import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index, Unique } from 'typeorm';

@ObjectType()
@Entity({ name: 'inv_equipment' })
@Unique(['sigla', 'inventoryNumber'])
@Index(['entityCode', 'uebCode'])
@Index(['sigla'])
export class InvEquipment extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad (REEUP)' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 50, name: 'sigla', unique: true })
  @Field({ description: 'Sigla oficial del equipo' })
  @AutoMap()
  sigla: string;

  @Column({
    type: 'varchar',
    length: 50,
    name: 'inventory_number',
    unique: true,
  })
  @Field({ description: 'Número de inventario (chapilla)' })
  @AutoMap()
  inventoryNumber: string;

  @Column({ type: 'varchar', length: 50, name: 'ua_number', nullable: true })
  @Field({ description: 'Número utilizable activo', nullable: true })
  @AutoMap()
  uaNumber?: string;

  @Column({
    type: 'varchar',
    length: 100,
    name: 'serial_number',
    nullable: true,
  })
  @Field({ description: 'Número de serie', nullable: true })
  @AutoMap()
  serialNumber?: string;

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
    type: 'varchar',
    length: 100,
    name: 'chassis_number',
    nullable: true,
  })
  @Field({ description: 'Número de chapa', nullable: true })
  @AutoMap()
  chassisNumber?: string;

  @Column({ type: 'integer', name: 'manufacture_year', nullable: true })
  @Field({ description: 'Año de fabricación', nullable: true })
  @AutoMap()
  manufactureYear?: number;

  @Column({ type: 'date', name: 'exploitation_date', nullable: true })
  @Field({ description: 'Fecha de explotación', nullable: true })
  @AutoMap()
  exploitationDate?: Date;

  @Column({ type: 'varchar', length: 20, name: 'ueb_code', nullable: true })
  @Field({ description: 'Código UEB', nullable: true })
  @AutoMap()
  uebCode?: string;

  @Column({
    type: 'varchar',
    length: 20,
    name: 'collective_code',
    nullable: true,
  })
  @Field({ description: 'Código colectivo', nullable: true })
  @AutoMap()
  collectiveCode?: string;

  @Column({
    type: 'varchar',
    length: 20,
    name: 'cost_center_code',
    nullable: true,
  })
  @Field({ description: 'Código de centro de costo', nullable: true })
  @AutoMap()
  costCenterCode?: string;

  @Column({ type: 'varchar', length: 50, name: 'gps_number', nullable: true })
  @Field({ description: 'Número de GPS', nullable: true })
  @AutoMap()
  gpsNumber?: string;

  @Column({ type: 'varchar', length: 10, name: 'status' })
  @Field({ description: 'Estado: MB/ALQ/BAJ' })
  @AutoMap()
  status: 'MB' | 'ALQ' | 'BAJ';

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  @Field({ description: 'Está activo', defaultValue: true })
  @AutoMap()
  isActive: boolean;
}
