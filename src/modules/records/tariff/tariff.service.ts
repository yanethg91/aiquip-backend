import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Field, Float, InputType, Int, ObjectType } from '@nestjs/graphql';
import { Tariff } from './tariff.entity';

/** RF-NOM-10: concepto de tarifa normalizado con UM y fórmula. */
@ObjectType('TariffConcepto')
export class TariffConceptoDTO {
  @Field(() => String, { nullable: true })
  id: string;

  @Field(() => String, { nullable: true })
  concepto: string;

  @Field(() => String, { nullable: true })
  um: string;

  @Field(() => String, { nullable: true })
  formula: string;

  @Field(() => Float, { nullable: true })
  monto: number;

  @Field(() => String, { nullable: true })
  year: string;
}

/** RF-NOM-10: resultado de aplicar la fórmula de un concepto. */
@ObjectType('TariffCalculo')
export class TariffCalculoDTO {
  @Field(() => String, { nullable: true })
  concepto: string;

  @Field(() => String, { nullable: true })
  formula: string;

  @Field(() => Float, { nullable: true })
  resultado: number;

  @Field(() => String, { nullable: true })
  aviso: string;
}

@ObjectType('TariffCalculoResumen')
export class TariffCalculoResumenDTO {
  @Field(() => String, { nullable: true })
  year: string;

  @Field(() => Int)
  conceptos: number;

  @Field(() => Int)
  conFormula: number;

  @Field(() => Float, { nullable: true })
  total: number;

  @Field(() => [TariffCalculoDTO], { nullable: 'items' })
  items: TariffCalculoDTO[];
}

/** Variables para aplicar las fórmulas (RF-NOM-10). */
@InputType('TariffVariablesInput')
export class TariffVariablesInput {
  @Field(() => Float, { nullable: true })
  cantidad?: number;

  @Field(() => Float, { nullable: true })
  precioUnitario?: number;

  /** Variables adicionales nombre -> valor (JSON libre). */
  @Field({ nullable: true })
  extras?: string;
}

const round4 = (n: number): number => Math.round(n * 10000) / 10000;

/**
 * RF-NOM-10: conceptos del Modelo 2 del Balance y del 126-254 con UM y
 * fórmula. El nomenclador vive en Tariff (data: { concepto, um, formula,
 * monto, variables? }) y este servicio expone el catálogo normalizado y el
 * cálculo por fórmula. Evaluación segura: se sustituyen identificadores por
 * valores numéricos y se valida que la expresión final solo contenga
 * dígitos y operadores aritméticos.
 */
@Injectable()
export class TariffService extends PaginatedCrudService<Tariff> {
  constructor(@InjectRepository(Tariff) repo: Repository<Tariff>) {
    super(repo, 'tariff');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  /** Catálogo normalizado de conceptos (UM + fórmula + monto). */
  async nomencladorConceptos(year?: string): Promise<TariffConceptoDTO[]> {
    const y = year != null && String(year) !== '' ? String(parseInt(year, 10)) : null;
    const records = (await this.repo.find()).filter((r) => (y ? r.year === y : true));
    return records.map((r) => {
      const d = r.data ?? {};
      return {
        id: r.id,
        concepto: String(d.concepto ?? d.nombre ?? d.indicador ?? '(sin concepto)'),
        um: String(d.um ?? d.unidad ?? '') || null,
        formula: String(d.formula ?? d.formulaCalculo ?? '') || null,
        monto: d.monto != null && !isNaN(Number(d.monto)) ? Number(d.monto) : null,
        year: r.year ?? null,
      };
    });
  }

  /** Evaluación segura de una fórmula aritmética con variables. */
  static evaluarFormula(formula: string, vars: Record<string, number>): number | null {
    if (!formula || !String(formula).trim()) return null;
    let expr = String(formula);
    // Sustituye {var}, [var] y variables sueltas por su valor numérico
    // (primero las de mayor longitud para evitar sustituciones parciales).
    const tokens = [...expr.matchAll(/[{[\]]?([a-zA-Z_][a-zA-Z0-9_ñÑ]*)[}\]]?/g)].map((m) => m[1]);
    const unicos = [...new Set(tokens)].sort((a, b) => b.length - a.length);
    for (const t of unicos) {
      const v = vars[t];
      const safe = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`[{\\[]?\\b${safe}\\b[}\\]]?`, 'g');
      expr = expr.replace(re, v == null || isNaN(Number(v)) ? '0' : String(Number(v)));
    }
    if (!/^[\d\s+\-*/().]+$/.test(expr)) return null;
    try {
      const val = Function(`"use strict"; return (${expr})`)();
      return typeof val === 'number' && isFinite(val) ? round4(val) : null;
    } catch {
      return null;
    }
  }

  /** RF-NOM-10: aplica las fórmulas por concepto (variables del data + extras). */
  async calcularConFormulas(year?: string, variables?: TariffVariablesInput): Promise<TariffCalculoResumenDTO> {
    const y = year != null && String(year) !== '' ? String(parseInt(year, 10)) : null;
    const records = (await this.repo.find()).filter((r) => (y ? r.year === y : true));
    const extrasVars: Record<string, number> = {};
    if (variables?.extras) {
      try {
        const parsed = JSON.parse(variables.extras);
        if (parsed && typeof parsed === 'object') {
          for (const [k, v] of Object.entries(parsed)) {
            if (!isNaN(Number(v))) extrasVars[k] = Number(v);
          }
        }
      } catch {
        // extras inválido se ignora (solo se usan las variables del data)
      }
    }
    const items: TariffCalculoDTO[] = [];
    let conFormula = 0;
    let total = 0;
    for (const r of records) {
      const d = r.data ?? {};
      const concepto = String(d.concepto ?? d.nombre ?? d.indicador ?? '(sin concepto)');
      const formula = String(d.formula ?? d.formulaCalculo ?? '') || null;
      const vars: Record<string, number> = {
        ...(d.variables && typeof d.variables === 'object' ? d.variables : {}),
        ...extrasVars,
        cantidad: variables?.cantidad ?? (Number(d.cantidad ?? 1) || 1),
        precioUnitario: variables?.precioUnitario ?? (Number(d.monto ?? 0) || 0),
        monto: Number(d.monto ?? 0) || 0,
      };
      let resultado: number | null = null;
      let aviso: string | null = null;
      if (formula) {
        resultado = TariffService.evaluarFormula(formula, vars);
        if (resultado == null) aviso = 'formula no evaluable (solo se permiten operaciones aritméticas)';
        else conFormula += 1;
      } else if (d.monto != null && !isNaN(Number(d.monto))) {
        resultado = round4(Number(d.monto) * (variables?.cantidad ?? 1));
        conFormula += 1;
      } else {
        aviso = 'sin formula ni monto';
      }
      if (resultado != null) total += resultado;
      items.push({ concepto, formula, resultado, aviso });
    }
    return {
      year: y,
      conceptos: items.length,
      conFormula,
      total: items.length ? round4(total) : null,
      items,
    };
  }
}
