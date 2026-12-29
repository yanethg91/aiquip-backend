import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { Form126254 } from './form126254.entity';

/** RF-EXP-24: indicador del 126-254 acumulado en el año. */
@ObjectType('Form126254AcumuladaFila')
export class Form126254AcumuladaFilaDTO {
  @Field(() => String, { nullable: true })
  numero: string;

  @Field(() => String, { nullable: true })
  indicador: string;

  @Field(() => String, { nullable: true })
  um: string;

  @Field(() => Float)
  valorAcumulado: number;

  @Field(() => Int)
  registros: number;
}

@ObjectType('Form126254Acumulada')
export class Form126254AcumuladaDTO {
  @Field(() => String)
  year: string;

  @Field(() => Int)
  informes: number;

  /** Cantidad de indicadores con valores acumulados (hasta 33 del formulario). */
  @Field(() => Int)
  indicadores: number;

  @Field(() => [Form126254AcumuladaFilaDTO], { nullable: 'items' })
  filas: Form126254AcumuladaFilaDTO[];
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * RF-EXP-24: formulario 126-254 anual (33 indicadores) — acumulado del año
 * por indicador. Convención del payload (compatible hacia atrás):
 * data.filas | data.rows | data.indicadores con { numero|codigo|indicador,
 * indicador|descripcion, um|unidad, valor|cantidad }.
 */
@Injectable()
export class Form126254Service extends PaginatedCrudService<Form126254> {
  constructor(@InjectRepository(Form126254) repo: Repository<Form126254>) {
    super(repo, 'form126254');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static filasOf(d: any): any[] {
    for (const k of ['filas', 'rows', 'indicadores']) {
      if (Array.isArray(d?.[k])) return d[k];
    }
    if (Array.isArray(d)) return d;
    return [];
  }

  private static valorOf(f: any): number {
    return Number(f?.valor ?? f?.cantidad ?? f?.produccion ?? 0) || 0;
  }

  /** Acumulado anual por indicador a partir de los informes del año. */
  async acumuladoAnual(year: string): Promise<Form126254AcumuladaDTO> {
    const y = String(parseInt(year, 10));
    const records = (await this.repo.find()).filter((r) => r.year === y);
    const byNumero = new Map<string, Form126254AcumuladaFilaDTO>();
    for (const rec of records) {
      for (const f of Form126254Service.filasOf(rec.data ?? {})) {
        const numero = f?.numero ?? f?.codigo ?? f?.indicador ?? null;
        const key = String(numero ?? '(sin numero)');
        const cur =
          byNumero.get(key) ??
          {
            numero: numero == null ? null : String(numero),
            indicador: String(f?.indicador ?? f?.descripcion ?? f?.concepto ?? '') || null,
            um: String(f?.um ?? f?.unidad ?? '') || null,
            valorAcumulado: 0,
            registros: 0,
          };
        cur.valorAcumulado += Form126254Service.valorOf(f);
        cur.registros += 1;
        byNumero.set(key, cur);
      }
    }
    const filas = [...byNumero.values()].map((f) => ({ ...f, valorAcumulado: round2(f.valorAcumulado) }));
    return {
      year: y,
      informes: records.length,
      indicadores: filas.length,
      filas: filas.sort((a, b) => String(a.numero ?? '').localeCompare(String(b.numero ?? ''))),
    };
  }
}
