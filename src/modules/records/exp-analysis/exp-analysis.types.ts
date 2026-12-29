import { Field, Float, Int, ObjectType } from '@nestjs/graphql';

/** RF-EXP-27: alerta de explotación generada por regla. */
@ObjectType('AlertaExplotacion')
export class AlertaExplotacionDTO {
  /** Tipo de alerta: RG_VENCIDA | SIN_REGISTRO_KM | JORNADA_INCUMPLIDA. */
  @Field(() => String)
  tipo: string;

  /** severidad: alta | media | baja. */
  @Field(() => String)
  severidad: string;

  @Field(() => String, { nullable: true })
  sigla: string;

  @Field(() => String, { nullable: true })
  equipoId: string;

  @Field(() => String)
  mensaje: string;

  @Field(() => String, { nullable: true })
  fecha: string;

  /** Detalle JSON de la alerta (valores que la disparan). */
  @Field(() => String, { nullable: true })
  detalle: string;
}

/** RF-EXP-28: ítem de consolidación de explotación. */
@ObjectType('ConsolidacionExplotacionItem')
export class ConsolidacionItemDTO {
  /** Clave del nivel (brigada, entityCode o legalPersonId). */
  @Field(() => String)
  clave: string;

  @Field(() => Int, { nullable: true })
  ordenes: number;

  @Field(() => Float, { nullable: true })
  horasNoEfectivas: number;

  @Field(() => Float, { nullable: true })
  produccion: number;

  @Field(() => Float, { nullable: true })
  km: number;

  @Field(() => Int, { nullable: true })
  equipos: number;
}

/** RF-EXP-28: consolidación del período por brigada/UEB/empresa. */
@ObjectType('ConsolidacionExplotacion')
export class ConsolidacionExplotacionDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  /** nivel: brigada | ueb | empresa. */
  @Field(() => String)
  nivel: string;

  @Field(() => [ConsolidacionItemDTO], { nullable: 'items' })
  items: ConsolidacionItemDTO[];

  @Field(() => Float, { nullable: true })
  totalProduccion: number;

  @Field(() => Float, { nullable: true })
  totalKm: number;

  @Field(() => Int)
  totalOrdenes: number;
}
