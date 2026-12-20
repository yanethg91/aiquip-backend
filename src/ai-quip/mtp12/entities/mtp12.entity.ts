import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

@ObjectType()
@Entity({ name: 'mtp12_norms' })
@Index(['brandModel', 'serviceCode', 'validFrom'], { unique: true })
export class Mtp12Norm extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo del equipo' })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 20, name: 'service_code' })
  @Field({
    description: 'Código del servicio (A, B, C, D, E, F, G, MTL, MTPD, RG)',
  })
  @AutoMap()
  serviceCode: string;

  @Column({ type: 'varchar', length: 100, name: 'service_name' })
  @Field({ description: 'Nombre del servicio' })
  @AutoMap()
  serviceName: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'interval_value' })
  @Field(() => Int, { description: 'Valor del intervalo (horas, km o litros)' })
  @AutoMap()
  intervalValue: number;

  @Column({
    type: 'enum',
    enum: ['HOURS', 'KM', 'LITERS'],
    name: 'interval_unit',
  })
  @Field({ description: 'Unidad del intervalo' })
  @AutoMap()
  intervalUnit: 'HOURS' | 'KM' | 'LITERS';

  @Column({ type: 'date', name: 'valid_from' })
  @Field({ description: 'Fecha de vigencia inicio' })
  @AutoMap()
  validFrom: Date;

  @Column({ type: 'date', name: 'valid_to', nullable: true })
  @Field({ description: 'Fecha de vigencia fin', nullable: true })
  @AutoMap()
  validTo?: Date;

  @Column({ type: 'varchar', length: 50, name: 'equipment_type' })
  @Field({ description: 'Tipo de equipo para filtrado' })
  @AutoMap()
  equipmentType: string;

  @Column({ default: true, name: 'is_active' })
  @Field({ description: 'Norma activa', defaultValue: true })
  @AutoMap()
  isActive: boolean;
}
