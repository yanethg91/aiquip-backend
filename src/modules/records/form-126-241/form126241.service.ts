import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, Int, ObjectType } from '@nestjs/graphql';
import { Form126241 } from './form126241.entity';

/** RF-EXP-23: fila del 126-241 acumulada en el trimestre. */
@ObjectType('Form126241TrimestralFila')
export class Form126241TrimestralFilaDTO {
  @Field(() => String, { nullable: true })
  codigo: string;

  @Field(() => String, { nullable: true })
  concepto: string;

  @Field(() => String, { nullable: true })
  um: string;

  @Field(() => Float)
  total: number;

  @Field(() => Float, { nullable: true })
  mes1: number;

  @Field(() => Float, { nullable: true })
  mes2: number;

  @Field(() => Float, { nullable: true })
  mes3: number;
}

@ObjectType('Form126241Trimestral')
export class Form126241TrimestralDTO {
  @Field(() => String)
  year: string;

  @Field(() => Int)
  trimestre: number;

  @Field(() => Int)
  informes: number;

  @Field(() => [Form126241TrimestralFilaDTO], { nullable: 'items' })
  filas: Form126241TrimestralFilaDTO[];
}

const round2 = (n: number): number => Math.round(n * 100) / 100;

/**
 * RF-EXP-23: formulario 126-241-01 (producción física trimestral) — acumulado
 * del trimestre por concepto. Convención del payload (compatible hacia atrás):
 * data.filas | data.rows | data.indicadores con { codigo|numero|concepto,
 * concepto|descripcion, um|unidad, valor|produccion|cantidad }.
 */
@Injectable()
export class Form126241Service extends PaginatedCrudService<Form126241> {
  constructor(@InjectRepository(Form126241) repo: Repository<Form126241>) {
    super(repo, 'form126241');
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
    return Number(f?.valor ?? f?.produccion ?? f?.cantidad ?? 0) || 0;
  }

  /** Acumulado del trimestre (1-3) por concepto a partir de los informes mensuales. */
  async trimestralAcumulada(year: string, trimestre: number): Promise<Form126241TrimestralDTO> {
    if (![1, 2, 3, 4].includes(trimestre)) throw new Error('trimestre debe ser 1..4');
    const y = String(parseInt(year, 10));
    const meses = trimestre === 1 ? [1, 2, 3] : trimestre === 2 ? [4, 5, 6] : trimestre === 3 ? [7, 8, 9] : [10, 11, 12];
    const records = (await this.repo.find()).filter(
      (r) => r.year === y && meses.includes(parseInt(r.month ?? '0', 10) || 0),
    );
    const byCodigo = new Map<string, Form126241TrimestralFilaDTO>();
    for (const rec of records) {
      const mes = parseInt(rec.month ?? '0', 10) || 0;
      for (const f of Form126241Service.filasOf(rec.data ?? {})) {
        const codigo = f?.codigo ?? f?.numero ?? f?.concepto ?? null;
        const key = String(codigo ?? '(sin codigo)');
        const cur =
          byCodigo.get(key) ??
          {
            codigo: codigo == null ? null : String(codigo),
            concepto: String(f?.concepto ?? f?.descripcion ?? '') || null,
            um: String(f?.um ?? f?.unidad ?? '') || null,
            total: 0,
            mes1: null,
            mes2: null,
            mes3: null,
          };
        const v = Form126241Service.valorOf(f);
        cur.total += v;
        const idx = meses.indexOf(mes);
        if (idx === 0) cur.mes1 = round2((cur.mes1 ?? 0) + v);
        if (idx === 1) cur.mes2 = round2((cur.mes2 ?? 0) + v);
        if (idx === 2) cur.mes3 = round2((cur.mes3 ?? 0) + v);
        byCodigo.set(key, cur);
      }
    }
    return {
      year: y,
      trimestre,
      informes: records.length,
      filas: [...byCodigo.values()].map((f) => ({ ...f, total: round2(f.total) })),
    };
  }
}
