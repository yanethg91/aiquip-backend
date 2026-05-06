import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { IsInt, IsString, Max, MaxLength } from '@nestjs/class-validator';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { MinLength } from 'class-validator';
import { Equipment } from 'src/ai-quip/equipment/entities/equipment.entity';
import { Uom } from 'src/ai-quip/uom/entities/uom.entity';
import { Column, Entity, JoinColumn, ManyToMany, ManyToOne } from 'typeorm';

@ObjectType()
@Entity({ name: 'equipment-standard' })
export class EquipmentStandard extends CBaseEntity {
  @Column({ type: 'int' })
  @Field({ description: 'Código' })
  @AutoMap()
  @IsInt()
  @Max(9999999999) // Máximo 10 dígitos
  code: number;

  @Column({ type: 'varchar', nullable: false, default: '', length: 255 })
  @Field({ description: 'Descripción de la operación' })
  @IsString()
  @AutoMap()
  @MaxLength(255)
  @MinLength(1)
  operationDescription: string;

  @ManyToOne(() => Uom, (uom) => uom.equipmentStandards, { nullable: false })
  @JoinColumn({ name: 'uom' })
  @Field(() => Uom, { nullable: false })
  @AutoMap()
  uom: Uom;

  @ManyToMany(() => Equipment, (e) => e.equipmentStandards)
  @Field(() => [Equipment], { nullable: false })
  equipments: Equipment[];
}
