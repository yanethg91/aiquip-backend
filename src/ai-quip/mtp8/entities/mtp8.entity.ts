import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'mtp8_spare_parts_demand' })
@Index(['sigla', 'requiredDate'])
@Index(['partCode'])
export class Mtp8SparePart extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla' })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 50, name: 'part_code' })
  @Field({ description: 'Código de pieza' })
  @AutoMap()
  partCode: string;

  @Column({ type: 'varchar', length: 200, name: 'description' })
  @Field({ description: 'Descripción de la pieza' })
  @AutoMap()
  description: string;

  @Column({
    type: 'varchar',
    length: 50,
    name: 'drawing_number',
    nullable: true,
  })
  @Field({ description: 'Número de plano', nullable: true })
  @AutoMap()
  drawingNumber?: string;

  @Column({ type: 'int', name: 'quantity' })
  @Field(() => Int, { description: 'Cantidad requerida' })
  @AutoMap()
  quantity: number;

  @Column({ type: 'date', name: 'required_date' })
  @Field({ description: 'Fecha en que deben estar disponibles' })
  @AutoMap()
  requiredDate: Date;

  @Column({ type: 'varchar', length: 100, name: 'supply_responsible' })
  @Field({ description: 'Responsable de abastecimiento' })
  @AutoMap()
  supplyResponsible: string;

  @Column({ default: false, name: 'checked_in_warehouse' })
  @Field({ description: 'Comprobado en almacén', defaultValue: false })
  @AutoMap()
  checkedInWarehouse: boolean;

  @Column({ type: 'date', name: 'warehouse_check_date', nullable: true })
  @Field({ description: 'Fecha de comprobación en almacén', nullable: true })
  @AutoMap()
  warehouseCheckDate?: Date;

  @Column({ type: 'text', name: 'purchase_management', nullable: true })
  @Field({ description: 'Gestión de compra', nullable: true })
  @AutoMap()
  purchaseManagement?: string;

  @Column({ default: false, name: 'parts_secured' })
  @Field({ description: 'Piezas aseguradas', defaultValue: false })
  @AutoMap()
  partsSecured: boolean;

  @Column({ type: 'date', name: 'secured_date', nullable: true })
  @Field({
    description: 'Fecha en que se aseguraron las piezas',
    nullable: true,
  })
  @AutoMap()
  securedDate?: Date;
}
