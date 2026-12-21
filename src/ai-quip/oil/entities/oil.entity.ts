import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity, ManyToOne, JoinColumn } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';
import { OilType } from '../../oil-type/entities/oil-type.entity';

export enum OilApplicationType {
  MOTOR = 'MOTOR',
  HYDRAULIC = 'HYDRAULIC',
  TRANSMISSION = 'TRANSMISSION',
}

registerEnumType(OilApplicationType, { name: 'OilApplicationType' });

@ObjectType()
@Entity({ name: 'oil' })
export class Oil extends CBaseEntity {
  @Column({
    type: 'varchar',
    length: 150,
    unique: true,
    nullable: false,
  })
  @Field({ description: 'Nombre del aceite', nullable: false })
  @AutoMap()
  name: string;

  @Column({
    type: 'enum',
    enum: OilApplicationType,
    nullable: false,
  })
  @Field(() => OilApplicationType, {
    description: 'Tipo de aplicación del aceite',
    nullable: false,
  })
  @AutoMap()
  applicationType: OilApplicationType;

  @ManyToOne(() => OilType, { eager: true, nullable: false })
  @JoinColumn({ name: 'oil_type_id' })
  @Field(() => OilType, {
    description: 'Tipo de aceite',
    nullable: false,
  })
  @AutoMap()
  oilType: OilType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción', nullable: true })
  @AutoMap()
  description: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  @Field({ description: 'Fabricante', nullable: true })
  @AutoMap()
  manufacturer: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  @Field({ description: 'Número de parte / referencia', nullable: true })
  @AutoMap()
  partNumber: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  @Field({
    description: 'Grado de viscosidad (ej: SAE 15W-40)',
    nullable: true,
  })
  @AutoMap()
  viscosityGrade: string;
}
