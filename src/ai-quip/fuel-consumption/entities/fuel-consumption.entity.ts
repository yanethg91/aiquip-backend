import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { EquipmentType } from '../../equipment-type/entities/equipment-type.entity';

@ObjectType()
@Entity({ name: 'fuel_consumption' })
export class FuelConsumption extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    nullable: false,
  })
  @Field({
    description: 'Descripción del consumo de combustible',
    nullable: false,
  })
  @AutoMap()
  description: string;

  @ManyToOne(() => EquipmentType, { eager: true, nullable: false })
  @JoinColumn({ name: 'equipment_type_id' })
  @Field(() => EquipmentType, {
    description: 'Tipo de equipo',
    nullable: false,
  })
  @AutoMap()
  equipmentType: EquipmentType;

  @Column({ type: 'float', nullable: false })
  @Field(() => Float, { description: 'Valor de consumo', nullable: false })
  @AutoMap()
  consumptionValue: number;
}
