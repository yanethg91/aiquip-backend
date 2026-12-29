import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { Mtp8 } from './mtp8.entity';

/**
 * RF-REP-02: atención del MTP-8 (solicitud de piezas). Convención del payload
 * (compatible hacia atrás): data.piezas | data.demanda como lista, o el propio
 * data como registro único. Cada pieza: { pieza|nombre|codigo|descripcion,
 * solicitada|cantidadSolicitada|cantidad, atendida|entregada|cantidadAtendida,
 * cerrada|cierre, gestionCompra|enGestion|gestion }.
 */
@Injectable()
export class Mtp8Service extends PaginatedCrudService<Mtp8> {
  constructor(@InjectRepository(Mtp8) repo: Repository<Mtp8>) {
    super(repo, 'mtp8');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** Filas de piezas de un registro MTP-8 (lista anidada o registro único). */
  private static piezasOf(d: any): any[] {
    for (const k of ['piezas', 'demanda', 'spareParts']) {
      if (Array.isArray(d?.[k])) return d[k];
    }
    if (d && typeof d === 'object' && (d.pieza ?? d.nombre ?? d.codigo ?? d.descripcion)) return [d];
    return [];
  }

  private static piezaOf(f: any): { pieza: string; solicitada: number; atendida: number; cerrada: boolean; gestionCompra: boolean } {
    return {
      pieza: String(f?.pieza ?? f?.nombre ?? f?.codigo ?? f?.descripcion ?? '(sin pieza)'),
      solicitada: Number(f?.solicitada ?? f?.cantidadSolicitada ?? f?.cantidad ?? 0) || 0,
      atendida: Number(f?.atendida ?? f?.entregada ?? f?.cantidadAtendida ?? 0) || 0,
      cerrada: f?.cerrada === true || f?.cierre === true || String(f?.estado ?? '').toUpperCase() === 'CERRADA',
      gestionCompra:
        f?.gestionCompra === true || f?.enGestion === true || String(f?.gestion ?? '').toUpperCase().includes('COMPRA'),
    };
  }

  private static recordsOfPeriod(repo: Repository<Mtp8>, year: string, month?: string) {
    const y = String(parseInt(year, 10));
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;
    // MTP-8 guarda data JSON con year/month en data o en columnas; se filtra
    // en memoria para portabilidad PostgreSQL/SQLite.
    return repo.find().then((all) =>
      all.filter((r: any) => {
        const rawYear = r.year ?? r.data?.year ?? r.data?.anio ?? null;
        const yRec = rawYear != null ? String(parseInt(String(rawYear), 10) || 0) : null;
        if (yRec && yRec !== y) return false;
        if (m != null) {
          const rawMonth = r.month ?? r.data?.month ?? r.data?.mes ?? null;
          const mRec = rawMonth != null ? String(parseInt(String(rawMonth), 10) || 0) : null;
          if (mRec && mRec !== m) return false;
        }
        return true;
      }),
    );
  }

  /** RF-REP-02: atención del MTP-8 (existencia -> gestión de compra -> cierre). */
  async atencion(year: string, month?: string) {
    const y = String(parseInt(year, 10));
    const records = await Mtp8Service.recordsOfPeriod(this.repo, y, month);
    let solicitadas = 0;
    let atendidas = 0;
    let cerradas = 0;
    let enGestionCompra = 0;
    let piezasCount = 0;
    for (const rec of records) {
      for (const f of Mtp8Service.piezasOf(rec.data ?? {})) {
        const p = Mtp8Service.piezaOf(f);
        piezasCount += 1;
        solicitadas += p.solicitada;
        atendidas += p.atendida;
        if (p.cerrada) cerradas += 1;
        if (p.gestionCompra) enGestionCompra += 1;
      }
    }
    const pendientes = Math.max(solicitadas - atendidas, 0);
    return {
      year: y,
      month: month ?? null,
      registros: records.length,
      piezas: piezasCount,
      solicitadas,
      atendidas,
      pendientes,
      cerradas,
      enGestionCompra,
      cumplimientoPct: solicitadas > 0 ? Math.round((atendidas / solicitadas) * 10000) / 100 : null,
    };
  }

  /** RF-REP-03: consolidación de la demanda de piezas del período. */
  async demandaPiezas(year: string, month?: string) {
    const y = String(parseInt(year, 10));
    const records = await Mtp8Service.recordsOfPeriod(this.repo, y, month);
    const byPieza = new Map<string, { pieza: string; demandaTotal: number; atendida: number; registros: number }>();
    for (const rec of records) {
      for (const f of Mtp8Service.piezasOf(rec.data ?? {})) {
        const p = Mtp8Service.piezaOf(f);
        const cur = byPieza.get(p.pieza) ?? { pieza: p.pieza, demandaTotal: 0, atendida: 0, registros: 0 };
        cur.demandaTotal += p.solicitada;
        cur.atendida += p.atendida;
        cur.registros += 1;
        byPieza.set(p.pieza, cur);
      }
    }
    const items = [...byPieza.values()].map((p) => ({
      ...p,
      pendiente: Math.max(p.demandaTotal - p.atendida, 0),
    }));
    return {
      year: y,
      month: month ?? null,
      piezasDistintas: items.length,
      demandaTotal: items.reduce((s, p) => s + p.demandaTotal, 0),
      atendidaTotal: items.reduce((s, p) => s + p.atendida, 0),
      items: items.sort((a, b) => b.demandaTotal - a.demandaTotal || a.pieza.localeCompare(b.pieza)),
    };
  }
}

/** RF-REP-02: atención consolidada del MTP-8. */
@ObjectType('Mtp8Atencion')
export class Mtp8AtencionDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => Int)
  registros: number;

  @Field(() => Int)
  piezas: number;

  @Field(() => Float)
  solicitadas: number;

  @Field(() => Float)
  atendidas: number;

  @Field(() => Float)
  pendientes: number;

  @Field(() => Int)
  cerradas: number;

  @Field(() => Int)
  enGestionCompra: number;

  @Field(() => Float, { nullable: true })
  cumplimientoPct: number;
}

/** RF-REP-03: demanda de una pieza consolidada del período. */
@ObjectType('DemandaPieza')
export class DemandaPiezaDTO {
  @Field(() => String)
  pieza: string;

  @Field(() => Float)
  demandaTotal: number;

  @Field(() => Float)
  atendida: number;

  @Field(() => Float)
  pendiente: number;

  @Field(() => Int)
  registros: number;
}

/** RF-REP-03: consolidación de la demanda de piezas. */
@ObjectType('DemandaPiezasResumen')
export class DemandaPiezasResumenDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => Int)
  piezasDistintas: number;

  @Field(() => Float)
  demandaTotal: number;

  @Field(() => Float)
  atendidaTotal: number;

  @Field(() => [DemandaPiezaDTO], { nullable: 'items' })
  items: DemandaPiezaDTO[];
}
