import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface ConsumptionEquivalence {
  number: 1 | 2 | 3 | 4;
  date: Date;
  theoreticalConsumption: number;
  unit: 'LITERS_PER_HOUR' | 'LITERS_PER_KM';
}

export interface UserAssignment {
  personId: number;
  role: 'OPERATOR' | 'DRIVER' | 'SUPERVISOR';
  startDate: Date;
  endDate?: Date;
  laborRecord?: string;
}

@ObjectType()
@Entity({ name: 'mtp42_equipment_record' })
@Index(['sigla'], { unique: true })
export class Mtp42Record extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla', unique: true })
  @Field({ description: 'Sigla del equipo (clave lógica a equipment)' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'varchar', length: 50, name: 'category' })
  @Field({ description: 'Categoría: TRANSPORT, CONSTRUCTION, COMPLEMENTARY' })
  @AutoMap()
  category: 'TRANSPORT' | 'CONSTRUCTION' | 'COMPLEMENTARY';

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'complexity',
    nullable: true,
  })
  @Field(() => Int, { description: 'Complejidad del equipo', nullable: true })
  @AutoMap()
  complexity?: number;

  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
    name: 'weight',
    nullable: true,
  })
  @Field(() => Int, { description: 'Peso del equipo', nullable: true })
  @AutoMap()
  weight?: number;

  @Column({ type: 'varchar', length: 50, name: 'wheels_tires', nullable: true })
  @Field({ description: 'Ruedas y neumáticos', nullable: true })
  @AutoMap()
  wheelsTires?: string;

  @Column({ type: 'varchar', length: 20, name: 'energy_type' })
  @Field({ description: 'Tipo de energía: DIESEL, GASOLINE, ELECTRIC' })
  @AutoMap()
  energyType: 'DIESEL' | 'GASOLINE' | 'ELECTRIC';

  @Column({ type: 'jsonb', name: 'consumption_equivalences', nullable: true })
  @Field({
    description: 'Hasta 4 equivalencias de consumo teórico con fecha',
    nullable: true,
  })
  @AutoMap()
  consumptionEquivalences?: ConsumptionEquivalence[];

  @Column({ type: 'jsonb', name: 'user_history', nullable: true })
  @Field({
    description: 'Usuarios sucesivos y choferes/operarios con fechas',
    nullable: true,
  })
  @AutoMap()
  userHistory?: UserAssignment[];

  @Column({ type: 'date', name: 'expedition_date' })
  @Field({ description: 'Fecha de expedición del expediente' })
  @AutoMap()
  expeditionDate: Date;

  @Column({ default: true, name: 'is_active' })
  @Field({ description: 'Registro activo', defaultValue: true })
  @AutoMap()
  isActive: boolean;
}
