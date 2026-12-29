import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-scalars';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { CausalTiempos, ClaveInterrupcion } from '../../../common/enums/tiempos.enums';

/** RF-EXP-04/05: tiempo no efectivo por causal en la orden C-32A. */
@ObjectType('CausalTiempoDTO')
export class CausalTiempoDTO {
  @Field(() => CausalTiempos)
  causal: CausalTiempos;

  @Field(() => Number)
  horas: number;
}

/** RF-EXP-08: interrupción del día con clave tipada. */
@ObjectType('InterrupcionDTO')
export class InterrupcionDTO {
  @Field(() => ClaveInterrupcion)
  clave: ClaveInterrupcion;

  @Field(() => Number)
  horas: number;

  @Field(() => String, { nullable: true })
  descripcion: string;
}

@ObjectType('WorkOrderC32A')
@Entity({ name: 'work_order_c32a' })
export class WorkOrderC32A {
  @PrimaryGeneratedColumn('uuid')
  @Field(() => ID)
  id: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  entityCode: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  year: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  month: string;

  @Column('text', { nullable: true })
  @Field(() => String, { nullable: true })
  brigade: string;

  @Column('json', { nullable: true })
  @Field(() => GraphQLJSON, { nullable: true })
  data: any;

  /** RF-EXP-13: obra vinculada a la orden (leída del payload data.obra). */
  @Field(() => String, { nullable: true })
  get obra(): string | null {
    const o = this.data?.obra ?? null;
    return o != null && String(o).trim() !== '' ? String(o).trim() : null;
  }

  /** Campos tipados leídos del payload JSON (compatibilidad hacia atrás). */
  @Field(() => [CausalTiempoDTO], { nullable: 'items' })
  get causalesTiempos(): CausalTiempoDTO[] {
    const lista = this.data?.causalesTiempos ?? [];
    if (!Array.isArray(lista)) return [];
    return lista.map((c: any) => ({
      causal: String(c?.causal ?? '').toUpperCase() as CausalTiempos,
      horas: Number(c?.horas ?? 0),
    }));
  }

  @Field(() => [InterrupcionDTO], { nullable: 'items' })
  get interrupciones(): InterrupcionDTO[] {
    const lista = this.data?.interrupciones ?? [];
    if (!Array.isArray(lista)) return [];
    return lista.map((c: any) => ({
      clave: String(c?.clave ?? '').toUpperCase().replace('.', '_') as ClaveInterrupcion,
      horas: Number(c?.horas ?? 0),
      descripcion: c?.descripcion ?? null,
    }));
  }
}
