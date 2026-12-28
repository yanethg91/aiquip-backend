import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Form126204 } from './form126204.entity';

/** RF-EXP-22: fila acumulada trimestral del formulario 126-204-01. */
export interface TrimestralRow {
  clave: string;
  descripcion: string;
  acumuladoTrimestre: number;
  porMes: { month: string; valor: number }[];
}

@Injectable()
export class Form126204Service extends PaginatedCrudService<Form126204> {
  constructor(@InjectRepository(Form126204) repo: Repository<Form126204>) {
    super(repo, 'form126204');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /**
   * RF-EXP-22: variante -01 trimestral acumulada del 126-204.
   *
   * Acumula por clave los valores mensuales del trimestre (los tres meses)
   * leyendo el payload JSON con compatibilidad hacia atrás:
   *  - data.valores = { clave: valor } o data.valores = [{clave, valor, descripcion?}]
   *  - data.explotacion / data.conceptos con la misma forma también se admiten.
   */
  async trimestralAcumulada(year: string, trimestre: number): Promise<TrimestralRow[]> {
    if (trimestre < 1 || trimestre > 4) throw new Error('trimestre debe estar entre 1 y 4');
    const y = String(parseInt(year, 10));
    const meses = [(trimestre - 1) * 3 + 1, (trimestre - 1) * 3 + 2, (trimestre - 1) * 3 + 3].map(String);

    const records = await this.repo
      .createQueryBuilder('form126204')
      .where('form126204.year = :year', { year: y })
      .andWhere('form126204.month IN (:...meses)', { meses })
      .getMany();

    // clave -> { descripcion, porMes }
    const acc = new Map<string, { descripcion: string; porMes: Map<string, number> }>();
    for (const rec of records) {
      const mes = String(parseInt(rec.month, 10));
      const d = rec.data ?? {};
      const listas = [d.valores, d.explotacion, d.conceptos, d.datos].filter((l: any) => l != null);
      for (const lista of listas) {
        if (Array.isArray(lista)) {
          for (const item of lista) {
            const clave = String(item?.clave ?? item?.nombre ?? item?.concepto ?? '');
            if (!clave) continue;
            const valor = Number(item?.valor ?? item?.importe ?? item?.cantidad ?? 0) || 0;
            this.push(acc, clave, item?.descripcion ?? '', mes, valor);
          }
        } else if (typeof lista === 'object') {
          for (const [clave, valor] of Object.entries(lista as Record<string, any>)) {
            this.push(acc, clave, '', mes, Number(valor) || 0);
          }
        }
      }
    }

    return [...acc.entries()].map(([clave, v]) => ({
      clave,
      descripcion: v.descripcion,
      acumuladoTrimestre: [...v.porMes.values()].reduce((s, x) => s + x, 0),
      porMes: meses.map((m) => ({ month: m, valor: v.porMes.get(m) ?? 0 })),
    }));
  }

  private push(
    acc: Map<string, { descripcion: string; porMes: Map<string, number> }>,
    clave: string,
    descripcion: string,
    mes: string,
    valor: number,
  ): void {
    if (!acc.has(clave)) acc.set(clave, { descripcion, porMes: new Map() });
    const entry = acc.get(clave);
    if (descripcion && !entry.descripcion) entry.descripcion = descripcion;
    entry.porMes.set(mes, (entry.porMes.get(mes) ?? 0) + valor);
  }
}
