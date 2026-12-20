import { Field, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Column, Entity } from 'typeorm';
import { CBaseEntity } from '@ai-package/nest-common';
import { AutoMap } from '@automapper/classes';

export enum SalaryScaleGrade {
  II = 'II',
  III = 'III',
  IV = 'IV',
  V = 'V',
  VI = 'VI',
  VII = 'VII',
  VIII = 'VIII',
  IX = 'IX',
  X = 'X',
  XI = 'XI',
  XII = 'XII',
  XIII = 'XIII',
}

registerEnumType(SalaryScaleGrade, {
  name: 'SalaryScaleGrade',
  description: 'Escalas salariales PRECONS',
});

@ObjectType()
@Entity({ name: 'salary_scale' })
export class SalaryScale extends CBaseEntity {
  @Column({ type: 'varchar', length: 50, unique: true, nullable: false })
  @Field({ description: 'Código único de la escala', nullable: false })
  @AutoMap()
  code: string;

  @Column({ type: 'varchar', length: 150, nullable: false })
  @Field({ description: 'Nombre descriptivo de la escala', nullable: false })
  @AutoMap()
  name: string;

  @Column({
    type: 'enum',
    enum: SalaryScaleGrade,
    nullable: false,
  })
  @Field(() => SalaryScaleGrade, {
    description: 'Grado de la escala salarial (II a XIII)',
    nullable: false,
  })
  @AutoMap()
  grade: SalaryScaleGrade;

  @Column({ type: 'float', nullable: false })
  @Field(() => Number, { description: 'Tarifa horaria base', nullable: false })
  @AutoMap()
  hourlyRate: number;

  @Column({ type: 'boolean', default: true, nullable: false })
  @Field({
    description: 'Incluye cargos: vacaciones, SS, antigüedad',
    nullable: false,
  })
  @AutoMap()
  includesCharges: boolean;

  @Column({ type: 'date', nullable: false })
  @Field(() => String, { description: 'Fecha de vigencia', nullable: false })
  @AutoMap()
  effectiveDate: string;
}
