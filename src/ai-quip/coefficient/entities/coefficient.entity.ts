import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

export enum CoefficientType {
  RESIDUAL_VALUE = 'RESIDUAL_VALUE',
  FIRE_INSURANCE_PREMIUM = 'FIRE_INSURANCE_PREMIUM',
  AVERAGE_POWER = 'AVERAGE_POWER',
  HANDLING_LOSS = 'HANDLING_LOSS',
  MOTOR_OIL = 'MOTOR_OIL',
  MAINTENANCE_REPAIR = 'MAINTENANCE_REPAIR',
  UTILITY = 'UTILITY',
}

registerEnumType(CoefficientType, { name: 'CoefficientType' });

@ObjectType()
@Entity({ name: 'coefficient' })
export class Coefficient extends CBaseEntity {
  @Column({
    type: 'enum',
    enum: CoefficientType,
    unique: true,
    nullable: false,
  })
  @Field(() => CoefficientType, {
    description: 'Tipo de coeficiente',
    nullable: false,
  })
  @AutoMap()
  type: CoefficientType;

  @Column({
    type: 'varchar',
    length: 150,
    nullable: false,
  })
  @Field({ description: 'Nombre descriptivo del coeficiente', nullable: false })
  @AutoMap()
  name: string;

  @Column({ type: 'float', nullable: false })
  @Field(() => Number, {
    description: 'Valor numérico del coeficiente',
    nullable: false,
  })
  @AutoMap()
  value: number;

  @Column({ type: 'varchar', length: 255, nullable: true })
  @Field({ description: 'Descripción / fórmula de aplicación', nullable: true })
  @AutoMap()
  description: string;
}
