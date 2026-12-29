import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { ProductionC33 } from './production-c33.entity';

/** RF-EXP-09: acumulado del mes por equipo y operación. */
@ObjectType('ProduccionC33Acumulada')
export class ProduccionC33AcumuladaDTO {
  @Field(() => String, { nullable: true })
  equipo: string;

  @Field(() => String)
  operacion: string;

  /** Suma de producción (t, m3, etc. según la operación) del período. */
  @Field(() => Float)
  produccion: number;

  /** Suma de horas trabajadas declaradas en las filas. */
  @Field(() => Float)
  horas: number;

  /** Suma de combustible declarado en las filas (litros). */
  @Field(() => Float)
  combustible: number;

  @Field(() => Int)
  registros: number;
}

/** Resultado del acumulado mensual (RF-EXP-09). */
@ObjectType('ProduccionC33AcumuladaResumen')
export class ProduccionC33AcumuladaResumenDTO {
  @Field(() => String)
  year: string;

  @Field(() => String, { nullable: true })
  month: string;

  @Field(() => String, { nullable: true })
  brigade: string;

  @Field(() => Int)
  informes: number;

  @Field(() => [ProduccionC33AcumuladaDTO], { nullable: 'items' })
  equipos: ProduccionC33AcumuladaDTO[];

  @Field(() => Float)
  produccionTotal: number;

  @Field(() => Float)
  horasTotal: number;

  @Field(() => Float)
  combustibleTotal: number;
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * RF-EXP-09: acumulado mensual de producción/tiempos/combustible por equipo
 * y operación sobre los informes C-33. Convención del payload (compatible
 * hacia atrás): data.filas | data.registros | data.equipos | data.rows, cada
 * fila con { equipo|sigla, operacion, produccion|cantidad, horas|tiempo,
 * combustible|litros }.
 */
@Injectable()
export class ProductionC33Service extends PaginatedCrudService<ProductionC33> {
  constructor(@InjectRepository(ProductionC33) repo: Repository<ProductionC33>) {
    super(repo, 'productionC33');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static filasOf(d: any): any[] {
    for (const k of ['filas', 'registros', 'equipos', 'rows']) {
      if (Array.isArray(d?.[k])) return d[k];
    }
    if (Array.isArray(d)) return d;
    return [];
  }

  async acumuladoMensual(year: string, month?: string, brigade?: string): Promise<ProduccionC33AcumuladaResumenDTO> {
    const y = String(parseInt(year, 10));
    const m = month != null && String(month) !== '' ? String(parseInt(month, 10)) : null;
    const b = brigade != null && String(brigade) !== '' ? String(brigade).trim().toUpperCase() : null;
    const records = (await this.repo.find()).filter((r) => {
      if (r.year !== y) return false;
      if (m != null && String(parseInt(r.month ?? '0', 10) || 0) !== m) return false;
      if (b && String(r.brigade ?? '').trim().toUpperCase() !== b) return false;
      return true;
    });
    const byKey = new Map<string, ProduccionC33AcumuladaDTO>();
    let produccionTotal = 0;
    let horasTotal = 0;
    let combustibleTotal = 0;
    for (const rec of records) {
      for (const f of ProductionC33Service.filasOf(rec.data ?? {})) {
        const equipo = f?.equipo ?? f?.sigla ?? f?.equipos ?? null;
        const operacion = f?.operacion ?? f?.operación ?? '(sin operación)';
        const key = `${String(equipo ?? '')}||${String(operacion)}`;
        const prod = Number(f?.produccion ?? f?.produccionDia ?? f?.cantidad ?? 0) || 0;
        const horas = Number(f?.horas ?? f?.tiempo ?? f?.hrsProd ?? 0) || 0;
        const comb = Number(f?.combustible ?? f?.litros ?? 0) || 0;
        const cur =
          byKey.get(key) ??
          { equipo: equipo == null ? null : String(equipo), operacion: String(operacion), produccion: 0, horas: 0, combustible: 0, registros: 0 };
        cur.produccion += prod;
        cur.horas += horas;
        cur.combustible += comb;
        cur.registros += 1;
        byKey.set(key, cur);
        produccionTotal += prod;
        horasTotal += horas;
        combustibleTotal += comb;
      }
    }
    const equipos = [...byKey.values()].map((e) => ({
      ...e,
      produccion: round2(e.produccion),
      horas: round2(e.horas),
      combustible: round2(e.combustible),
    }));
    return {
      year: y,
      month: m,
      brigade: brigade ?? null,
      informes: records.length,
      equipos: equipos.sort((a, c) => String(a.equipo ?? '').localeCompare(String(c.equipo ?? ''))),
      produccionTotal: round2(produccionTotal),
      horasTotal: round2(horasTotal),
      combustibleTotal: round2(combustibleTotal),
    };
  }
}
