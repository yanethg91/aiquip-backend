import { AutoMap } from '@automapper/classes';
import { Field, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface MotorRecord {
  brand: string;
  model: string;
  series: string;
  rpm: number;
  power: number;
  installationDate: Date;
}

export interface MotorSubstitution {
  previousMotor: MotorRecord;
  newMotor: MotorRecord;
  substitutionDate: Date;
  reason: string;
}

export interface AggregateRecord {
  name: string;
  brand: string;
  model: string;
  series: string;
  installationDate: Date;
  status: 'ACTIVE' | 'REPLACED' | 'REMOVED';
}

export interface AccessoryRecord {
  name: string;
  code: string;
  installationDate: Date;
  status: 'ACTIVE' | 'REMOVED';
}

@ObjectType()
@Entity({ name: 'mtp5_aggregates' })
@Index(['sigla'], { unique: true })
export class Mtp5Aggregate extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'sigla', unique: true })
  @Field({ description: 'Sigla del equipo' })
  @AutoMap()
  sigla: string;

  @Column({ type: 'jsonb', name: 'main_motor', nullable: true })
  @Field({ description: 'Motor principal', nullable: true })
  @AutoMap()
  mainMotor?: MotorRecord;

  @Column({ type: 'jsonb', name: 'motor_substitutions', default: [] })
  @Field({ description: 'Sustituciones de motor', nullable: true })
  @AutoMap()
  motorSubstitutions: MotorSubstitution[];

  @Column({ type: 'jsonb', name: 'major_aggregates', default: [] })
  @Field({ description: 'Agregados mayores', nullable: true })
  @AutoMap()
  majorAggregates: AggregateRecord[];

  @Column({ type: 'jsonb', name: 'accessories', default: [] })
  @Field({ description: 'Accesorios y otros elementos', nullable: true })
  @AutoMap()
  accessories: AccessoryRecord[];
}
