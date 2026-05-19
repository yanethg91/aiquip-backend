import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsNumber, IsString, MaxLength } from '@nestjs/class-validator';
import { ObjectType, Field } from '@nestjs/graphql';
import { MinLength } from 'class-validator';
import { Uom } from '../../uom/entities/uom.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany } from 'typeorm';
import { EquipmentStandardSelectedEquipments } from './equipment-standard-selected-equipments.entity';

@ObjectType()
@Entity({ name: 'equipment_standards' })
export class EquipmentStandard extends CBaseEntity {
  @Column({ type: 'varchar', default: '', length: 10 })
  @Field({ description: 'Código' })
  @AutoMap()
  @IsString()
  @MaxLength(10)
  code: string;

  @Column({ type: 'varchar', nullable: false, default: '', length: 255 })
  @Field({ description: 'Descripción de la operación' })
  @IsString()
  @AutoMap()
  @MaxLength(255)
  @MinLength(1)
  operationDescription: string;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field({ description: 'Capacidad' })
  @IsNumber()
  @AutoMap()
  capacity: number;

  @Column({ type: 'varchar', nullable: false, default: '', length: 255 })
  @Field({ description: 'Tipo de equipos' })
  @IsString()
  @AutoMap()
  @MaxLength(255)
  @MinLength(1)
  type: string;

  @ManyToOne(() => Uom, (uom) => uom.equipmentStandards, { nullable: false })
  @JoinColumn({ name: 'uom' })
  @Field(() => Uom, { nullable: false })
  @AutoMap()
  uom: Uom;

  @OneToMany(
    () => EquipmentStandardSelectedEquipments, 
    (se) => se.equipmentStandard, 
    { nullable: true }
  )
  @Field(() => [EquipmentStandardSelectedEquipments], { nullable: true })
  selectedEquipments: EquipmentStandardSelectedEquipments[];
}
