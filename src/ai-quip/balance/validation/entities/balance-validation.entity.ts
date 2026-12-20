import { AutoMap } from '@automapper/classes';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { CBaseEntity } from '@ai-package/nest-common';
import { Column, Entity, Index } from 'typeorm';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  details: ValidationDetail[];
}

export interface ValidationDetail {
  code: string;
  description: string;
  model1Value: number;
  model2Value: number;
  diff: number;
  passed: boolean;
}

@ObjectType()
@Entity({ name: 'balance_validation' })
@Index(['entityCode', 'year', 'validationType'])
export class BalanceValidation extends CBaseEntity {
  @Column({ type: 'varchar', length: 20, name: 'entity_code' })
  @Field({ description: 'Código de entidad' })
  @AutoMap()
  entityCode: string;

  @Column({ type: 'varchar', length: 10, name: 'year' })
  @Field({ description: 'Año' })
  @AutoMap()
  year: string;

  @Column({ type: 'varchar', length: 20, name: 'validation_type' })
  @Field({
    description:
      'Tipo de validación: V1, V2, V3, V4, V5, V6, V7, V8, V9, V10, V11, V12',
  })
  @AutoMap()
  validationType:
    | 'V1'
    | 'V2'
    | 'V3'
    | 'V4'
    | 'V5'
    | 'V6'
    | 'V7'
    | 'V8'
    | 'V9'
    | 'V10'
    | 'V11'
    | 'V12';

  @Column({ type: 'boolean', name: 'passed' })
  @Field({ description: 'Validación pasada' })
  @AutoMap()
  passed: boolean;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    name: 'model1_value',
    nullable: true,
  })
  @Field(() => Int, { description: 'Valor Modelo 1', nullable: true })
  @AutoMap()
  model1Value?: number;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    name: 'model2_value',
    nullable: true,
  })
  @Field(() => Int, { description: 'Valor Modelo 2', nullable: true })
  @AutoMap()
  model2Value?: number;

  @Column({
    type: 'decimal',
    precision: 18,
    scale: 2,
    name: 'difference',
    nullable: true,
  })
  @Field(() => Int, { description: 'Diferencia', nullable: true })
  @AutoMap()
  difference?: number;

  @Column({ type: 'text', name: 'error_message', nullable: true })
  @Field({ description: 'Mensaje de error', nullable: true })
  @AutoMap()
  errorMessage?: string;

  @Column({ type: 'jsonb', name: 'details', nullable: true })
  @Field({ description: 'Detalles de la validación', nullable: true })
  @AutoMap()
  details?: ValidationDetail[];
}
