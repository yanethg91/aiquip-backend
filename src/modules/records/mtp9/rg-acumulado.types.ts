import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType('RgIncidencia')
export class RgIncidenciaDTO {
  @Field(() => String, { nullable: true })
  id: string;

  @Field(() => String)
  sigla: string;

  @Field(() => String)
  fecha: string;

  @Field(() => String, { nullable: true })
  descripcion: string;
}

/**
 * RF-MNT-13: acumulado de RG por semestre con reinicio por MTL sellado
 * (RF-MNT-10) y objetivo semestral del plan MTP-6 (RF-MNT-06).
 */
@ObjectType('RgAcumuladoSemestre')
export class RgAcumuladoSemestreDTO {
  @Field(() => String)
  sigla: string;

  @Field(() => String)
  year: string;

  @Field(() => Int)
  semestre: number;

  /** RG que cuentan para el semestre (tras aplicar reinicio por MTL). */
  @Field(() => Int)
  rgAcumuladoSemestre: number;

  @Field(() => String, { nullable: true })
  fechaUltimaRG: string;

  @Field(() => String, { nullable: true })
  fechaUltimaMTL: string;

  /** RF-MNT-06: objetivo de RG del semestre según plan MTP-6. */
  @Field(() => Int, { nullable: true })
  objetivoSemestral: number;

  @Field(() => [RgIncidenciaDTO], { nullable: 'items' })
  incidencias: RgIncidenciaDTO[];

  @Field(() => Boolean)
  reinicioAplicado: boolean;
}

/** RF-MNT-12/13: contexto RG del aviso MTP-10 (RG previas + acumulado + 30 días). */
@ObjectType('Mtp10AvisoRg')
export class Mtp10AvisoRgDTO {
  @Field(() => String)
  mtp10Id: string;

  @Field(() => String, { nullable: true })
  sigla: string;

  @Field(() => [RgIncidenciaDTO], { nullable: 'items' })
  rgPrevias: RgIncidenciaDTO[];

  @Field(() => Int)
  rgAcumuladoSemestre: number;

  @Field(() => String, { nullable: true })
  fechaUltimaRG: string;

  /** Días de antelación del aviso respecto a la RG prevista (RF-MNT-12). */
  @Field(() => Int, { nullable: true })
  diasAntelacion: number;

  /** true si el aviso cumple la antelación mínima de 30 días. */
  @Field(() => Boolean, { nullable: true })
  validacion30Dias: boolean;

  @Field(() => String, { nullable: true })
  mensajeValidacion: string;
}
