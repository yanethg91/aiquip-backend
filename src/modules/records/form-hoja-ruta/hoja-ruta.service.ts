import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { HojaRuta } from './hoja-ruta.entity';
import { assertFilasValidas, capacidadMaxima } from './hoja-ruta.input';

/** RF-EXP-11, Cuadro I: trabajo del vehículo (viajes y producción). */
@ObjectType('HojaRutaCuadroI')
export class HojaRutaCuadroI {
  @Field(() => Float)
  viajesTotal: number;

  @Field(() => Float)
  produccionTotal: number;

  @Field(() => Float)
  produccionPorCapacidad: number;

  @Field(() => Int)
  filas: number;
}

/** RF-EXP-11, Cuadro II: tiempos de la jornada. */
@ObjectType('HojaRutaCuadroII')
export class HojaRutaCuadroII {
  @Field(() => Float)
  horasProduccion: number;

  @Field(() => Float)
  tiempoEstacionado: number;

  @Field(() => Float)
  tiempoMovimiento: number;

  @Field(() => Float)
  tiempoLimpieza: number;

  @Field(() => Float)
  tiempoTotal: number;
}

/** RF-EXP-11, Cuadro III: km recorridos y distancia de tiro. */
@ObjectType('HojaRutaCuadroIII')
export class HojaRutaCuadroIII {
  @Field(() => Float)
  kmRecorridos: number;

  @Field(() => Float, { nullable: true })
  distTiroPromedio: number;

  @Field(() => Float, { nullable: true })
  kmPorHoraProductiva: number;
}

/** RF-EXP-11, Cuadro IV: índices de la hoja de ruta. */
@ObjectType('HojaRutaCuadroIV')
export class HojaRutaCuadroIV {
  @Field(() => Float)
  toneladasKm: number;

  @Field(() => Float, { nullable: true })
  kmPorViaje: number;

  @Field(() => Float, { nullable: true })
  tonPorViaje: number;

  @Field(() => Float, { nullable: true })
  usoJornada: number;
}

@ObjectType('HojaRutaResumen')
export class HojaRutaResumenDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => String, { nullable: true })
  entityCode: string;

  @Field(() => Int)
  hojas: number;

  @Field(() => Int)
  filas: number;

  @Field(() => HojaRutaCuadroI)
  cuadroI: HojaRutaCuadroI;

  @Field(() => HojaRutaCuadroII)
  cuadroII: HojaRutaCuadroII;

  @Field(() => HojaRutaCuadroIII)
  cuadroIII: HojaRutaCuadroIII;

  @Field(() => HojaRutaCuadroIV)
  cuadroIV: HojaRutaCuadroIV;
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * RF-EXP-11: Hoja de Ruta de transporte con cálculo de los cuadros I-IV:
 *  - I (trabajo): viajes y producción total (y % de la capacidad declarada).
 *  - II (tiempos): horas de producción, estacionado, movimiento y limpieza.
 *  - III (km): km recorridos, distancia de tiro promedio y km por hora
 *    productiva.
 *  - IV (índices): toneladas-km, km por viaje, toneladas por viaje y uso de
 *    la jornada (horas de producción / tiempo total).
 */
@Injectable()
export class HojaRutaService extends PaginatedCrudService<HojaRuta> {
  constructor(@InjectRepository(HojaRuta) repo: Repository<HojaRuta>) {
    super(repo, 'hojaRuta');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static filasOf(d: any): any[] {
    for (const k of ['filas', 'viajes', 'registros']) {
      if (Array.isArray(d?.[k])) return d[k];
    }
    return [];
  }

  private static num(f: any, ...keys: string[]): number {
    for (const k of keys) {
      const v = f?.[k];
      if (v != null && !isNaN(Number(v))) return Number(v);
    }
    return 0;
  }

  private static filaNormalizada(f: any) {
    return {
      distTiro: HojaRutaService.num(f, 'distTiro', 'distTiroKm'),
      viajes: HojaRutaService.num(f, 'viajes', 'viajesTotal'),
      produccion: HojaRutaService.num(f, 'produccion', 'toneladas', 'ton'),
      tiempoEstacionado: HojaRutaService.num(f, 'tiempoEstacionado', 'estacionado'),
      tiempoMovimiento: HojaRutaService.num(f, 'tiempoMovimiento', 'movimiento'),
      tiempoLimpieza: HojaRutaService.num(f, 'tiempoLimpieza', 'limpieza'),
      kmRecorridos: HojaRutaService.num(f, 'kmRecorridos', 'km'),
      hrasProd: HojaRutaService.num(f, 'hrasProd', 'horasProduccion', 'horasProd'),
    };
  }

  /** Cuadros I-IV del período (año, mes y UEB opcionales). */
  async resumen(year: string, month?: string, entityCode?: string): Promise<HojaRutaResumenDTO> {
    const y = String(parseInt(year, 10));
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;
    const ec = entityCode != null && String(entityCode).trim() !== '' ? String(entityCode).trim() : null;
    const records = (await this.repo.find()).filter((r) => {
      if (r.year !== y) return false;
      if (m != null && String(parseInt(r.month ?? '0', 10) || 0) !== m) return false;
      if (ec && String(r.entityCode ?? '').toLowerCase() !== ec.toLowerCase()) return false;
      return true;
    });
    const filas = records.flatMap((r) => HojaRutaService.filasOf(r.data ?? {}).map((f) => HojaRutaService.filaNormalizada(f)));

    const viajesTotal = filas.reduce((s, f) => s + f.viajes, 0);
    const produccionTotal = filas.reduce((s, f) => s + f.produccion, 0);
    const capacidades = records.map((r) => capacidadMaxima(r.data)).filter((c): c is number => c != null);
    const capacidadMedia = capacidades.length ? capacidades.reduce((s, c) => s + c, 0) / capacidades.length : null;

    const hrasProd = filas.reduce((s, f) => s + f.hrasProd, 0);
    const estacionado = filas.reduce((s, f) => s + f.tiempoEstacionado, 0);
    const movimiento = filas.reduce((s, f) => s + f.tiempoMovimiento, 0);
    const limpieza = filas.reduce((s, f) => s + f.tiempoLimpieza, 0);
    const tiempoTotal = hrasProd + estacionado + movimiento + limpieza;

    const km = filas.reduce((s, f) => s + f.kmRecorridos, 0);
    const conTiro = filas.filter((f) => f.distTiro > 0);
    const distTiroPromedio = conTiro.length ? conTiro.reduce((s, f) => s + f.distTiro, 0) / conTiro.length : null;

    const tonKm = filas.reduce((s, f) => s + f.produccion * f.distTiro, 0);

    return {
      year: y,
      month: m,
      entityCode: ec,
      hojas: records.length,
      filas: filas.length,
      cuadroI: {
        viajesTotal: round2(viajesTotal),
        produccionTotal: round2(produccionTotal),
        produccionPorCapacidad:
          capacidadMedia && capacidadMedia > 0 && viajesTotal > 0
            ? round2((produccionTotal / (viajesTotal * capacidadMedia)) * 10000) / 100
            : null,
        filas: filas.length,
      },
      cuadroII: {
        horasProduccion: round2(hrasProd),
        tiempoEstacionado: round2(estacionado),
        tiempoMovimiento: round2(movimiento),
        tiempoLimpieza: round2(limpieza),
        tiempoTotal: round2(tiempoTotal),
      },
      cuadroIII: {
        kmRecorridos: round2(km),
        distTiroPromedio: distTiroPromedio == null ? null : round2(distTiroPromedio),
        kmPorHoraProductiva: hrasProd > 0 ? round2(km / hrasProd) : null,
      },
      cuadroIV: {
        toneladasKm: round2(tonKm),
        kmPorViaje: viajesTotal > 0 ? round2(km / viajesTotal) : null,
        tonPorViaje: viajesTotal > 0 ? round2(produccionTotal / viajesTotal) : null,
        usoJornada: tiempoTotal > 0 ? round2((hrasProd / tiempoTotal) * 10000) / 100 : null,
      },
    };
  }

  async createWithValidation(input: any): Promise<HojaRuta> {
    assertFilasValidas(input?.data?.filas ?? input?.data?.viajes);
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<HojaRuta> {
    assertFilasValidas(input?.data?.filas ?? input?.data?.viajes);
    return this.update(input);
  }
}
