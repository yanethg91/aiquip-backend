import { Field, Float, ObjectType } from '@nestjs/graphql';
import { Column, Entity, OneToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { EquipmentType } from '../../equipment-type/entities/equipment-type.entity';

@ObjectType()
@Entity({ name: 'grease_consumption' })
export class GreaseConsumption extends CBaseEntity {
  @OneToOne(() => EquipmentType, { eager: true, nullable: false })
  @JoinColumn({ name: 'equipment_type_id' })
  @Field(() => EquipmentType, {
    description: 'Tipo de equipo',
    nullable: false,
  })
  @AutoMap()
  equipmentType: EquipmentType;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field(() => Float, {
    description: 'Consumo para equipos < 100 HP',
    nullable: false,
  })
  @AutoMap()
  consumptionUnder100: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field(() => Float, {
    description: 'Consumo para equipos 100-150 HP',
    nullable: false,
  })
  @AutoMap()
  consumption100to150: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field(() => Float, {
    description: 'Consumo para equipos 150-200 HP',
    nullable: false,
  })
  @AutoMap()
  consumption150to200: number;

  @Column({ type: 'float', nullable: false, default: 0 })
  @Field(() => Float, {
    description: 'Consumo para equipos > 200 HP',
    nullable: false,
  })
  @AutoMap()
  consumptionOver200: number;
}
