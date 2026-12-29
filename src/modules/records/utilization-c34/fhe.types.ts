import { Field, Float, ObjectType } from '@nestjs/graphql';

/** RF-EXP-04/05: FHE mensual y acumulado por equipo, calculados desde el C-34. */
@ObjectType('FheEquipoRow')
export class FheEquipoRow {
  @Field(() => String)
  equipo: string;

  @Field(() => String)
  year: string;

  /** Mes consultado (1-12). */
  @Field(() => String)
  month: string;

  /** Fondo de tiempo del mes (fhb, horas). */
  @Field(() => Float)
  fhbMes: number;

  /** Horas efectivamente trabajadas del mes (ftr). */
  @Field(() => Float)
  ftrMes: number;

  /** FHE del mes = ftr / fhb (0..1). */
  @Field(() => Float, { nullable: true })
  fheMes: number;

  /** FHE acumulado del año hasta el mes consultado = SUM(ftr) / SUM(fhb). */
  @Field(() => Float, { nullable: true })
  fheAcumulado: number;

  /** Horas acumuladas trabajadas del año hasta el mes. */
  @Field(() => Float)
  ftrAcumulado: number;

  /** Fondo de tiempo acumulado del año hasta el mes. */
  @Field(() => Float)
  fhbAcumulado: number;
}
