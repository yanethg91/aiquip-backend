import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Nt1 } from '../../records/nt1/nt1.entity';
import { Nt3 } from '../../records/nt3/nt3.entity';
import { T4 } from '../../records/t4/t4.entity';
import { SieCReport, SieCCuadro, SieCWorkshop, WorkshopCategory } from './sie-c-workshops.entity';
import { Field, Int, ObjectType } from '@nestjs/graphql';

/** RF-EXP-10 + RF-REP-10: permanencia de un equipo en taller. */
@ObjectType('PermanenciaTaller')
export class PermanenciaTallerDTO {
  @Field(() => String)
  equipo: string;

  /** Fecha de entrada (NT-1, ISO yyyy-mm-dd). */
  @Field(() => String)
  fechaEntrada: string;

  /** Fecha de salida (T-4) si ya salió. */
  @Field(() => String, { nullable: true })
  fechaSalida: string;

  /** Días de permanencia entrada -> salida (null si sigue en taller). */
  @Field(() => Int, { nullable: true })
  dias: number;

  @Field(() => String, { nullable: true })
  taller: string;

  @Field(() => String, { nullable: true })
  categoria: string;

  /** SALIDO | EN TALLER. */
  @Field(() => String)
  estado: string;
}

/**
 * RF-REP-12: estadística de talleres por categoría B/BC/C para el informe
 * estatal SIE-C (cuadros semestrales).
 *
 * Fuentes de datos:
 *  - NT-1 (recepciones): entradas al taller -> data.recepcion {fecha, equipo, taller, categoria?}
 *  - NT-3 (registros): salidas con trabajo ejecutado -> data.registro {fecha, actividad, ejecutado, taller?, categoria?}
 *  - T-4 (etiquetas): marca de salida del equipo -> data.etiqueta {equipo, fecha (fechaSalida?), taller?, categoria?}
 *
 * La categoría del taller se resuelve así: campo `categoria` del registro si
 * existe; si no, lookup por nombre de taller en la tabla sie_c_workshops;
 * si tampoco hay taller, se clasifica como 'C' (categoría por defecto).
 */
@Injectable()
export class SieCWorkshopsService extends PaginatedCrudService<SieCWorkshop> {
  constructor(
    @InjectRepository(SieCWorkshop) repo: Repository<SieCWorkshop>,
    @InjectRepository(Nt1) private readonly nt1Repo: Repository<Nt1>,
    @InjectRepository(Nt3) private readonly nt3Repo: Repository<Nt3>,
    @InjectRepository(T4) private readonly t4Repo: Repository<T4>,
  ) {
    super(repo, 'sieCWorkshop');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static norm(s: any): string {
    return String(s ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toUpperCase();
  }

  private static inSemester(fecha: string, year: string, semestre: number): boolean {
    if (!fecha) return false;
    const m = String(fecha).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m || m[1] !== String(parseInt(year, 10))) return false;
    const mes = parseInt(m[2], 10);
    return semestre === 1 ? mes <= 6 : mes >= 7;
  }

  private static payload(d: any, ...keys: string[]): any {
    if (!d || typeof d !== 'object') return null;
    for (const k of keys) {
      if (d[k] && typeof d[k] === 'object') return d[k];
    }
    return d;
  }

  private static categoriaOf(payload: any, lookup: Map<string, WorkshopCategory>): WorkshopCategory {
    const raw = payload?.categoria ?? payload?.categoriaTaller ?? null;
    if (raw) {
      const t = SieCWorkshopsService.norm(raw);
      if (t === 'B') return WorkshopCategory.B;
      if (t === 'BC') return WorkshopCategory.BC;
      return WorkshopCategory.C;
    }
    const taller = payload?.taller ?? payload?.workshop ?? null;
    if (taller && lookup.has(SieCWorkshopsService.norm(taller))) {
      return lookup.get(SieCWorkshopsService.norm(taller));
    }
    return WorkshopCategory.C;
  }

  /** Cuadros SIE-C del semestre con agregados de NT-1/NT-3/T-4. */
  async sieCReport(year: string, semestre: number): Promise<SieCReport> {
    if (semestre !== 1 && semestre !== 2) throw new Error('semestre debe ser 1 o 2');
    const y = String(parseInt(year, 10));

    // Lookup de clasificación de talleres
    const clasificaciones = await this.repo.find();
    const lookup = new Map<string, WorkshopCategory>(
      clasificaciones.map((c) => [SieCWorkshopsService.norm(c.taller), c.categoria]),
    );

    const [nt1s, nt3s, t4s] = await Promise.all([this.nt1Repo.find(), this.nt3Repo.find(), this.t4Repo.find()]);

    // Entradas: NT-1 recepciones del semestre
    const entradas = nt1s
      .map((r) => SieCWorkshopsService.payload(r.data, 'recepcion', 'entrada'))
      .filter((p) => p && SieCWorkshopsService.inSemester(p.fecha, y, semestre));
    // Salidas: NT-3 registros ejecutados del semestre
    const salidas = nt3s
      .map((r) => SieCWorkshopsService.payload(r.data, 'registro', 'salida'))
      .filter((p) => p && (p.ejecutado === undefined || p.ejecutado === true) && SieCWorkshopsService.inSemester(p.fecha, y, semestre));
    // Marcas T-4 del semestre (salidas de equipo del taller)
    const marcas = t4s
      .map((r) => SieCWorkshopsService.payload(r.data, 'etiqueta', 'taller'))
      .filter((p) => p && SieCWorkshopsService.inSemester(p.fechaSalida ?? p.fecha, y, semestre));

    const cuadros: SieCCuadro[] = ([WorkshopCategory.B, WorkshopCategory.BC, WorkshopCategory.C] as WorkshopCategory[]).map(
      (cat) => {
        const ent = entradas.filter((p) => SieCWorkshopsService.categoriaOf(p, lookup) === cat);
        const sal = salidas.filter((p) => SieCWorkshopsService.categoriaOf(p, lookup) === cat);
        const mar = marcas.filter((p) => SieCWorkshopsService.categoriaOf(p, lookup) === cat);
        const equipos = new Set<string>([...ent, ...sal].map((p) => String(p.equipo ?? p.equipos ?? '')).filter(Boolean));
        const talleres = [
          ...new Set<string>([...ent, ...sal, ...mar].map((p) => p.taller).filter(Boolean).map((t) => String(t))),
        ];
        // Tiempo promedio en taller: dias entre entrada NT-1 y salida T-4 por equipo
        const tiempos: number[] = [];
        for (const m of mar) {
          const eq = String(m.equipo ?? '');
          const salida = new Date(String(m.fechaSalida ?? m.fecha).slice(0, 10));
          const entradaRec = ent.find((e) => String(e.equipo ?? '') === eq);
          if (entradaRec && !isNaN(salida.getTime())) {
            const entrada = new Date(String(entradaRec.fecha).slice(0, 10));
            if (!isNaN(entrada.getTime()) && salida.getTime() >= entrada.getTime()) {
              tiempos.push(Math.round((salida.getTime() - entrada.getTime()) / 86400000));
            }
          }
        }
        const promedio = tiempos.length
          ? Math.round(tiempos.reduce((s, t) => s + t, 0) / tiempos.length)
          : null;
        return {
          categoria: cat,
          entradas: ent.length,
          salidas: sal.length,
          equipos: equipos.size,
          tiempoPromedioEnTallerDias: promedio,
          talleres,
        };
      },
    );

    return {
      year: y,
      semestre,
      cuadros,
      totalEntradas: cuadros.reduce((s, c) => s + c.entradas, 0),
      totalSalidas: cuadros.reduce((s, c) => s + c.salidas, 0),
    };
  }

  /**
   * RF-EXP-10 + RF-REP-10: permanencia en taller por equipo — entrada por
   * NT-1 (recepción) y salida por T-4 (etiqueta), en días. Los equipos sin
   * salida se marcan como EN TALLER. Filtra por año de la entrada y, si se
   * pasa, por sigla del equipo.
   */
  async permanenciaTaller(year: string, sigla?: string): Promise<PermanenciaTallerDTO[]> {
    const y = String(parseInt(year, 10));
    const [nt1s, t4s] = await Promise.all([this.nt1Repo.find(), this.t4Repo.find()]);
    const clasificaciones = await this.repo.find();
    const lookup = new Map<string, WorkshopCategory>(
      clasificaciones.map((c) => [SieCWorkshopsService.norm(c.taller), c.categoria]),
    );
    const entradas = nt1s
      .map((r) => SieCWorkshopsService.payload(r.data, 'recepcion', 'entrada'))
      .filter((p) => p && String(p.fecha ?? '').startsWith(y))
      .filter((p) => (sigla ? String(p.equipo ?? '').toLowerCase() === String(sigla).toLowerCase() : true));
    const marcas = t4s
      .map((r) => SieCWorkshopsService.payload(r.data, 'etiqueta', 'taller'))
      .filter((p) => p && String(p.fechaSalida ?? p.fecha ?? '').startsWith(y));
    const out: PermanenciaTallerDTO[] = [];
    for (const ent of entradas) {
      const equipo = String(ent.equipo ?? '');
      if (!equipo) continue;
      const fechaEntrada = String(ent.fecha).slice(0, 10);
      const salida = marcas
        .filter((m) => String(m.equipo ?? '') === equipo)
        .map((m) => String(m.fechaSalida ?? m.fecha ?? '').slice(0, 10))
        .filter((f) => f >= fechaEntrada)
        .sort()[0];
      const cat = SieCWorkshopsService.categoriaOf(ent, lookup);
      out.push({
        equipo,
        fechaEntrada,
        fechaSalida: salida ?? null,
        dias: salida ? Math.round((new Date(salida).getTime() - new Date(fechaEntrada).getTime()) / 86400000) : null,
        taller: ent.taller ? String(ent.taller) : null,
        categoria: cat,
        estado: salida ? 'SALIDO' : 'EN TALLER',
      });
    }
    return out.sort((a, b) => a.fechaEntrada.localeCompare(b.fechaEntrada) || a.equipo.localeCompare(b.equipo));
  }

  /** Filas planas para el generador de reportes (Excel/PDF). */
  async exportRows(year: string, semestre: number): Promise<{ headers: string[]; rows: any[][] }> {
    const rep = await this.sieCReport(year, semestre);
    const headers = ['Categoria', 'Entradas (NT-1)', 'Salidas (NT-3)', 'Equipos', 'Tiempo promedio en taller (dias)', 'Talleres'];
    const rows = rep.cuadros.map((c) => [c.categoria, c.entradas, c.salidas, c.equipos, c.tiempoPromedioEnTallerDias ?? 'n/a', (c.talleres ?? []).join(', ')]);
    rows.push(['TOTAL', rep.totalEntradas, rep.totalSalidas, '', '', '']);
    return { headers, rows };
  }
}
