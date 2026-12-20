import { AutoMap } from '@automapper/classes';
import { Field, Float, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity } from 'typeorm';

@ObjectType()
@Entity({ name: 'exp_tire_battery' })
export class TireBattery extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, name: 'equipment_code' })
  @Field({ description: 'Código de equipo', nullable: false })
  @AutoMap()
  equipmentCode: string;

  @Column({ type: 'varchar', length: 100, name: 'brand_model' })
  @Field({ description: 'Marca-Modelo', nullable: false })
  @AutoMap()
  brandModel: string;

  @Column({ type: 'varchar', length: 50, name: 'equipment_type' })
  @Field({ description: 'Tipo de equipo', nullable: false })
  @AutoMap()
  equipmentType: string;

  @Column({ type: 'varchar', length: 50, name: 'item_type' })
  @Field({
    description: 'Tipo: N (Nuevo), R (Recapado), U (Usado)',
    nullable: false,
  })
  @AutoMap()
  itemType: string;

  @Column({ type: 'integer', name: 'duration_km' })
  @Field(() => Float, { description: 'Duración en km' })
  @AutoMap()
  durationKm: number;

  @Column({ type: 'integer', name: 'duration_liters' })
  @Field(() => Float, { description: 'Duración en litros', nullable: true })
  @AutoMap()
  durationLiters?: number;

  @Column({ type: 'varchar', length: 100, name: 'reason' })
  @Field({ description: 'Razón de instalación/remoción', nullable: false })
  @AutoMap()
  reason: string;

  @Column({ type: 'varchar', length: 100, name: 'source' })
  @Field({ description: 'Origen: MTP-6 o C-38', nullable: false })
  @AutoMap()
  source: string;

  @Column({ type: 'date', name: 'installation_date' })
  @Field({ description: 'Fecha de instalación', nullable: false })
  @AutoMap()
  installationDate: Date;

  @Column({ type: 'date', name: 'removal_date', nullable: true })
  @Field({ description: 'Fecha de remoción', nullable: true })
  @AutoMap()
  removalDate?: Date;
}
