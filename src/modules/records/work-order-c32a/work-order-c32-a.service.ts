import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { WorkOrderC32A } from './work-order-c32-a.entity';
import { assertCausalesValidas, assertInterrupcionesValidas } from '../../../common/enums/tiempos.enums';

/** RF-REP-10/11: tiempos y costos calculados de una orden C-32A. */
@ObjectType('WorkOrderTiemposCostos')
export class WorkOrderTiemposCostosDTO {
  @Field(() => String, { nullable: true })
  id: string;

  @Field(() => String, { nullable: true })
  entityCode: string;

  @Field(() => String, { nullable: true })
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => String, { nullable: true })
  brigade: string;

  /** RF-EXP-13: obra vinculada a la orden (data.obra). */
  @Field(() => String, { nullable: true })
  obra: string;

  @Field(() => Float)
  horasCausales: number;

  @Field(() => Float)
  horasInterrupciones: number;

  @Field(() => Float)
  horasNoEfectivas: number;

  @Field(() => Float)
  jornadaEfectiva: number;

  /** RF-EXP-06: jornada efectiva >= 8 h. */
  @Field(() => Boolean)
  cumpleJornadaMinima: boolean;

  @Field(() => Float, { nullable: true })
  costoManoObra: number;

  @Field(() => Float, { nullable: true })
  costoMateriales: number;

  @Field(() => Float, { nullable: true })
  costosIndirectos: number;

  @Field(() => Float, { nullable: true })
  costoTotal: number;
}

/** RF-REP-10/11: agregado del período con el detalle por orden. */
@ObjectType('WorkOrderTiemposCostosResumen')
export class WorkOrderTiemposCostosResumenDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => Int)
  ordenes: number;

  @Field(() => Int)
  jornadasCumplidas: number;

  @Field(() => Int)
  jornadasIncumplidas: number;

  @Field(() => Float)
  horasNoEfectivasTotal: number;

  @Field(() => Float)
  jornadaEfectivaTotal: number;

  @Field(() => Float, { nullable: true })
  costoManoObraTotal: number;

  @Field(() => Float, { nullable: true })
  costoMaterialesTotal: number;

  @Field(() => Float, { nullable: true })
  costosIndirectosTotal: number;

  @Field(() => Float, { nullable: true })
  costoTotal: number;

  @Field(() => [WorkOrderTiemposCostosDTO], { nullable: 'items' })
  detalle: WorkOrderTiemposCostosDTO[];
}

/** RF-EXP-13: producción y ordenes consolidadas por obra. */
@ObjectType('ProduccionPorObra')
export class ProduccionPorObraDTO {
  @Field(() => String)
  obra: string;

  @Field(() => Int)
  ordenes: number;

  /** Producción declarada en data.produccion (suma de las ordenes de la obra). */
  @Field(() => Float, { nullable: true })
  produccion: number;

  @Field(() => Float)
  horasNoEfectivas: number;

  @Field(() => Float)
  jornadaEfectiva: number;
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

@Injectable()
export class WorkOrderC32AService extends PaginatedCrudService<WorkOrderC32A> {
  constructor(@InjectRepository(WorkOrderC32A) repo: Repository<WorkOrderC32A>) {
    super(repo, 'workOrderC32A');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** RF-EXP-06: redondeo de horas a múltiplos de 0.5 (medias horas). */
  static redondearHoras(h: number): number {
    const v = Number(h) || 0;
    return Math.round(v * 2) / 2;
  }

  /**
   * RF-EXP-04/05/08: valida las causales de tiempos no efectivos y las claves
   * de interrupción cuando el payload las incluye. Los payloads antiguos sin
   * estas claves siguen aceptándose (compatibilidad hacia atrás).
   */
  private static validarCausalesYPayload(data: any): void {
    if (!data || typeof data !== 'object') return;
    assertCausalesValidas(data.causalesTiempos);
    assertInterrupcionesValidas(data.interrupciones);
  }

  /** RF-EXP-06: aplica el redondeo a medias horas sobre el payload persistido. */
  private static redondearPayloadHoras(data: any): void {
    if (!data || typeof data !== 'object') return;
    if (Array.isArray(data.causalesTiempos)) {
      for (const c of data.causalesTiempos) c.horas = WorkOrderC32AService.redondearHoras(c?.horas);
    }
    if (Array.isArray(data.interrupciones)) {
      for (const i of data.interrupciones) i.horas = WorkOrderC32AService.redondearHoras(i?.horas);
    }
  }

  /** RF-REP-11: costos declarados del payload (mano de obra, materiales, indirectos). */
  private static costosOf(data: any): { manoObra: number | null; materiales: number | null; indirectos: number | null } {
    const manoObraRaw = data?.manoObra ?? data?.manoDeObra ?? null;
    let manoObra: number | null = null;
    if (manoObraRaw != null && typeof manoObraRaw === 'object') {
      const horas = Number(manoObraRaw.horas ?? 0);
      const tarifa = Number(manoObraRaw.tarifa ?? manoObraRaw.tarifaHoraria ?? 0);
      if (manoObraRaw.costo != null) manoObra = Number(manoObraRaw.costo) || 0;
      else if (horas > 0 && tarifa > 0) manoObra = horas * tarifa;
    } else if (manoObraRaw != null && !isNaN(Number(manoObraRaw))) {
      manoObra = Number(manoObraRaw);
    }
    let materiales: number | null = null;
    const matRaw = data?.materiales ?? null;
    if (Array.isArray(matRaw)) {
      materiales = matRaw.reduce((s: number, m: any) => s + (Number(m?.costo ?? m?.importe ?? m?.monto ?? 0) || 0), 0);
    } else if (matRaw != null && !isNaN(Number(matRaw))) {
      materiales = Number(matRaw);
    }
    const indRaw = data?.indirectos ?? data?.costosIndirectos ?? null;
    const indirectos = indRaw != null && !isNaN(Number(indRaw)) ? Number(indRaw) : null;
    return { manoObra, materiales, indirectos };
  }

  private static tiemposCostosOf(r: WorkOrderC32A): WorkOrderTiemposCostosDTO {
    const d = r.data ?? {};
    const horasCausales = (d.causalesTiempos ?? []).reduce((s: number, c: any) => s + (Number(c?.horas) || 0), 0);
    const horasInterrupciones = (d.interrupciones ?? []).reduce((s: number, c: any) => s + (Number(c?.horas) || 0), 0);
    const noEfectivas = horasCausales + horasInterrupciones;
    const jornadaEfectiva = Math.max(24 - noEfectivas, 0);
    const costos = WorkOrderC32AService.costosOf(d);
    const alguno = costos.manoObra != null || costos.materiales != null || costos.indirectos != null;
    const costoTotal = alguno
      ? (costos.manoObra ?? 0) + (costos.materiales ?? 0) + (costos.indirectos ?? 0)
      : null;
    return {
      id: r.id,
      entityCode: r.entityCode ?? null,
      year: r.year ?? null,
      month: r.month ?? null,
      brigade: r.brigade ?? null,
      obra: d.obra ? String(d.obra) : null,
      horasCausales: round2(horasCausales),
      horasInterrupciones: round2(horasInterrupciones),
      horasNoEfectivas: round2(noEfectivas),
      jornadaEfectiva: round2(jornadaEfectiva),
      cumpleJornadaMinima: jornadaEfectiva >= 8,
      costoManoObra: costos.manoObra == null ? null : round2(costos.manoObra),
      costoMateriales: costos.materiales == null ? null : round2(costos.materiales),
      costosIndirectos: costos.indirectos == null ? null : round2(costos.indirectos),
      costoTotal: costoTotal == null ? null : round2(costoTotal),
    };
  }

  /** RF-REP-10/11 + RF-EXP-06: tiempos y costos de las OT del período. */
  async resumenTiemposCostos(year: string, month?: string): Promise<WorkOrderTiemposCostosResumenDTO> {
    const y = String(parseInt(year, 10));
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;
    const records = (await this.repo.find()).filter(
      (r) => r.year === y && (m == null || String(parseInt(r.month ?? '0', 10) || 0) === m),
    );
    const detalle = records.map((r) => WorkOrderC32AService.tiemposCostosOf(r));
    const conCosto = detalle.filter((d) => d.costoTotal != null);
    return {
      year: y,
      month: m,
      ordenes: detalle.length,
      jornadasCumplidas: detalle.filter((d) => d.cumpleJornadaMinima).length,
      jornadasIncumplidas: detalle.filter((d) => !d.cumpleJornadaMinima).length,
      horasNoEfectivasTotal: round2(detalle.reduce((s, d) => s + d.horasNoEfectivas, 0)),
      jornadaEfectivaTotal: round2(detalle.reduce((s, d) => s + d.jornadaEfectiva, 0)),
      costoManoObraTotal: conCosto.length ? round2(detalle.reduce((s, d) => s + (d.costoManoObra ?? 0), 0)) : null,
      costoMaterialesTotal: conCosto.length ? round2(detalle.reduce((s, d) => s + (d.costoMateriales ?? 0), 0)) : null,
      costosIndirectosTotal: conCosto.length ? round2(detalle.reduce((s, d) => s + (d.costosIndirectos ?? 0), 0)) : null,
      costoTotal: conCosto.length ? round2(detalle.reduce((s, d) => s + (d.costoTotal ?? 0), 0)) : null,
      detalle,
    };
  }

  /** RF-EXP-13: compatibilización de la producción C-32A con obras (agrupación por data.obra). */
  async produccionPorObra(year: string, month?: string): Promise<ProduccionPorObraDTO[]> {
    const y = String(parseInt(year, 10));
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;
    const records = (await this.repo.find()).filter(
      (r) => r.year === y && (m == null || String(parseInt(r.month ?? '0', 10) || 0) === m),
    );
    const byObra = new Map<string, WorkOrderC32A[]>();
    for (const r of records) {
      const obra = String(r.data?.obra ?? '(sin obra)').trim() || '(sin obra)';
      byObra.set(obra, [...(byObra.get(obra) ?? []), r]);
    }
    const out: ProduccionPorObraDTO[] = [];
    for (const [obra, list] of byObra.entries()) {
      const det = list.map((r) => WorkOrderC32AService.tiemposCostosOf(r));
      const produccion = list.some((r) => r.data?.produccion != null)
        ? round2(list.reduce((s, r) => s + (Number(r.data?.produccion) || 0), 0))
        : null;
      out.push({
        obra,
        ordenes: list.length,
        produccion,
        horasNoEfectivas: round2(det.reduce((s, d) => s + d.horasNoEfectivas, 0)),
        jornadaEfectiva: round2(det.reduce((s, d) => s + d.jornadaEfectiva, 0)),
      });
    }
    return out.sort((a, b) => a.obra.localeCompare(b.obra));
  }

  async createWithValidation(input: any): Promise<WorkOrderC32A> {
    WorkOrderC32AService.validarCausalesYPayload(input?.data);
    WorkOrderC32AService.redondearPayloadHoras(input?.data);
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<WorkOrderC32A> {
    WorkOrderC32AService.validarCausalesYPayload(input?.data);
    WorkOrderC32AService.redondearPayloadHoras(input?.data);
    return this.update(input);
  }
}
