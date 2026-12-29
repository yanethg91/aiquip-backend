import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Mtp9 } from './mtp9.entity';
import { Mtp6 } from '../mtp6/mtp6.entity';
import { Mtp12 } from '../mtp12/mtp12.entity';
import { Mtp13 } from '../mtp13/mtp13.entity';
import { RgVencidaDTO } from './rg-acumulado.types';

/** Incidencia RG identificada en el informe MTP-9. */
export interface RgIncidencia {
  id: number | string;
  sigla: string;
  fecha: string;
  descripcion: string;
}

/**
 * RF-MNT-13: acumulado de reparaciones generales (RG) por semestre.
 *
 * Reglas de negocio:
 *  - Semestre 1: ene-jun · Semestre 2: jul-dic.
 *  - La RG se identifica en MTP-9 por data.incidencia.tipo ∈ {RG, reparación
 *    general} (comparación sin acentos y case-insensitive).
 *  - RF-MNT-10 (reinicio): tras un MTL sellado (MTP-12/MTP-13, tipo MTL con
 *    estado sellado), el acumulado reinicia: solo cuentan las RG posteriores
 *    a la fecha del último MTL sellado del equipo.
 *  - RF-MNT-06 (objetivo semestral): el objetivo de RG del semestre se lee
 *    de MTP-6 (data.objetivoRGSemestral del plan del año).
 */
@Injectable()
export class RgAcumuladoService {
  constructor(
    @InjectRepository(Mtp9) private readonly mtp9Repo: Repository<Mtp9>,
    @InjectRepository(Mtp6) private readonly mtp6Repo: Repository<Mtp6>,
    @InjectRepository(Mtp12) private readonly mtp12Repo: Repository<Mtp12>,
    @InjectRepository(Mtp13) private readonly mtp13Repo: Repository<Mtp13>,
  ) {}

  private static norm(s: any): string {
    return String(s ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim()
      .toUpperCase();
  }

  private static isRg(tipo: any): boolean {
    const t = RgAcumuladoService.norm(tipo);
    return t === 'RG' || t === 'REPARACION GENERAL';
  }

  private static isMtlSellado(d: any): boolean {
    if (!d || typeof d !== 'object') return false;
    const tipo = RgAcumuladoService.norm(d.tipo ?? d.tipoMantenimiento);
    const estado = RgAcumuladoService.norm(d.estado ?? d.estadoEjecucion);
    const sellado = d.sellado === true || estado === 'SELLADO';
    return tipo === 'MTL' && sellado;
  }

  private static fechaOf(d: any): string | null {
    if (!d || typeof d !== 'object') return null;
    const raw = d.incidencia?.fecha ?? d.fecha ?? d.fechaEjecucion ?? null;
    if (!raw) return null;
    const m = String(raw).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[1]}-${m[2]}-${m[3]}` : null;
  }

  private siglaOf(d: any): string | null {
    const s = d?.sigla ?? d?.equipo ?? d?.equipoSigla ?? null;
    return s ? String(s) : null;
  }

  /** RGs registradas en MTP-9 para una sigla dentro de un semestre (sin aplicar reinicio). */
  private async rgIncidencias(sigla: string, year: string, semestre: number): Promise<RgIncidencia[]> {
    const reports = await this.mtp9Repo.find();
    const y = String(parseInt(year, 10));
    const out: RgIncidencia[] = [];
    for (const r of reports) {
      const d = r.data;
      if (!d || this.siglaOf(d) !== sigla) continue;
      const tipo = d.incidencia?.tipo ?? d.tipo;
      if (!RgAcumuladoService.isRg(tipo)) continue;
      const fecha = RgAcumuladoService.fechaOf(d);
      if (!fecha || !fecha.startsWith(y)) continue;
      const mes = parseInt(fecha.slice(5, 7), 10);
      const inSemester = semestre === 1 ? mes <= 6 : mes >= 7;
      if (!inSemester) continue;
      out.push({
        id: r.id,
        sigla,
        fecha,
        descripcion: d.incidencia?.descripcion ?? d.descripcion ?? '',
      });
    }
    return out.sort((a, b) => a.fecha.localeCompare(b.fecha));
  }

  /** Fecha del último MTL sellado del equipo (MTP-12 o MTP-13). */
  async fechaUltimaMtlSellado(sigla: string): Promise<string | null> {
    const [norms, records] = await Promise.all([this.mtp12Repo.find(), this.mtp13Repo.find()]);
    let ultima: string | null = null;
    for (const rec of [...norms, ...records]) {
      const d = rec.data;
      if (!d || this.siglaOf(d) !== sigla) continue;
      if (!RgAcumuladoService.isMtlSellado(d)) continue;
      const fecha = RgAcumuladoService.fechaOf(d);
      if (fecha && (!ultima || fecha > ultima)) ultima = fecha;
    }
    return ultima;
  }

  /**
   * RF-MNT-06/10/13: acumulado RG del semestre con reinicio por MTL sellado,
   * objetivo semestral del plan MTP-6 y fechas de referencia.
   */
  async acumuladoSemestre(sigla: string, year: string, semestre: number): Promise<{
    sigla: string;
    year: string;
    semestre: number;
    rgAcumuladoSemestre: number;
    fechaUltimaRG: string | null;
    fechaUltimaMTL: string | null;
    objetivoSemestral: number | null;
    incidencias: RgIncidencia[];
    reinicioAplicado: boolean;
  }> {
    if (semestre !== 1 && semestre !== 2) throw new Error('semestre debe ser 1 o 2');
    const todas = await this.rgIncidencias(sigla, year, semestre);
    const fechaUltimaMTL = await this.fechaUltimaMtlSellado(sigla);
    const aplicables = fechaUltimaMTL ? todas.filter((r) => r.fecha > fechaUltimaMTL) : todas;
    const objetivo = await this.objetivoRGSemestral(year, semestre, sigla);
    return {
      sigla,
      year: String(parseInt(year, 10)),
      semestre,
      rgAcumuladoSemestre: aplicables.length,
      fechaUltimaRG: todas.length ? todas[todas.length - 1].fecha : null,
      fechaUltimaMTL,
      objetivoSemestral: objetivo,
      incidencias: aplicables,
      reinicioAplicado: !!fechaUltimaMTL,
    };
  }

  /** RF-MNT-06: objetivo de RG del semestre leído del plan MTP-6 del año. */
  async objetivoRGSemestral(year: string, semestre: number, sigla?: string): Promise<number | null> {
    const planes = await this.mtp6Repo.find();
    const y = String(parseInt(year, 10));
    const key = semestre === 1 ? 'objetivoRGSemestral' : 'objetivoRGSemestral2';
    for (const p of planes) {
      const d = p.data;
      if (!d || typeof d !== 'object') continue;
      if (sigla && d.sigla && String(d.sigla) !== sigla) continue;
      const anioPlan = d.year ?? d.anio ?? null;
      if (anioPlan && String(anioPlan) !== y) continue;
      const raw = d[key] ?? d.objetivoRG ?? null;
      if (raw != null && !isNaN(Number(raw))) return Number(raw);
    }
    return null;
  }

  /** Suma meses a una fecha ISO yyyy-mm-dd (para estimar la próxima RG). */
  static addMeses(iso: string, meses: number): string {
    const d = new Date(`${iso}T00:00:00Z`);
    d.setUTCMonth(d.getUTCMonth() + meses);
    return d.toISOString().slice(0, 10);
  }

  /**
   * RF-MNT-18: RG vencidas y estimados al nuevo plan. Para cada sigla con
   * incidencias MTP-9 o plan MTP-6 se compara el acumulado del semestre con
   * el objetivo del plan (vencida si acumulado >= objetivo) y se estima la
   * próxima RG aplicando el índice de periodicidad (data.indiceMesesRG del
   * plan MTP-6, 6 meses por defecto) sobre la fecha de la última RG.
   */
  async rgVencidas(year: string, semestre: number): Promise<RgVencidaDTO[]> {
    if (semestre !== 1 && semestre !== 2) throw new Error('semestre debe ser 1 o 2');
    const [reports, planes] = await Promise.all([this.mtp9Repo.find(), this.mtp6Repo.find()]);
    const y = String(parseInt(year, 10));
    const siglas = new Set<string>();
    for (const r of reports) {
      const s = this.siglaOf(r.data);
      if (s) siglas.add(s);
    }
    for (const p of planes) {
      const s = p.data?.sigla ?? p.data?.equipo;
      if (s) siglas.add(String(s));
    }
    const out: RgVencidaDTO[] = [];
    for (const sigla of [...siglas].sort()) {
      const acum = await this.acumuladoSemestre(sigla, y, semestre);
      const plan = planes.find((p) => {
        const s = p.data?.sigla ?? p.data?.equipo;
        return s && String(s) === sigla;
      });
      const indiceMeses = Number(plan?.data?.indiceMesesRG ?? plan?.data?.indicePeriodicidadRG ?? 6) || 6;
      const fechaEstimada = acum.fechaUltimaRG ? RgAcumuladoService.addMeses(acum.fechaUltimaRG, indiceMeses) : null;
      const objetivo = acum.objetivoSemestral;
      const vencida = objetivo != null && acum.rgAcumuladoSemestre >= objetivo;
      out.push({
        sigla,
        semestre,
        year: y,
        rgAcumulado: acum.rgAcumuladoSemestre,
        objetivo,
        vencida,
        fechaUltimaRG: acum.fechaUltimaRG,
        fechaEstimadaProximaRG: fechaEstimada,
        indiceMeses,
        mensaje: vencida
          ? `RG vencida S${semestre}: acumulado ${acum.rgAcumuladoSemestre} >= objetivo ${objetivo}`
          : `En meta S${semestre}: ${acum.rgAcumuladoSemestre}/${objetivo ?? 'n/d'}` +
            (fechaEstimada ? ` · próxima estimada ${fechaEstimada}` : ''),
      });
    }
    return out.sort((a, b) => Number(b.vencida) - Number(a.vencida) || a.sigla.localeCompare(b.sigla));
  }

  /**
   * Cuadratura RF-MNT-13: total RG de MTP-9 en el semestre (sin reinicio)
   * para verificar contra el acumulado con reinicio aplicado.
   */
  async cuadraturaMtp9(sigla: string, year: string, semestre: number): Promise<{ totalMtp9: number; incidencias: RgIncidencia[] }> {
    const inc = await this.rgIncidencias(sigla, year, semestre);
    return { totalMtp9: inc.length, incidencias: inc };
  }
}
