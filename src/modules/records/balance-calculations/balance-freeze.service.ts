import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BalanceValidation } from '../balance-validation/balance-validation.entity';

/**
 * RF-BAL-14: congelado del balance aprobado por año y entidad.
 *
 * El estado de congelado se guarda como un registro de BalanceValidation con
 * data.tipo = "CONGELADO" y data.congelado = true, de modo que el histórico
 * de certificaciones quede en la misma tabla de validaciones del balance.
 * Mientras exista un registro congelado para el año/entidad, los servicios de
 * balance-model1, balance-model2, balance-c39 y balance-mechanization rechazan
 * create/update/remove vía `assertNotFrozen`.
 */
@Injectable()
export class BalanceFreezeService {
  constructor(
    @InjectRepository(BalanceValidation) private readonly repo: Repository<BalanceValidation>,
  ) {}

  private static normYear(year?: string | null): string | null {
    if (year == null || String(year).trim() === '') return null;
    const y = String(parseInt(String(year), 10));
    return isNaN(parseInt(y, 10)) ? null : y;
  }

  /** Busca el registro de congelado vigente para el año/entidad (null si no hay). */
  async findFrozen(year?: string | null, entidad?: string | null): Promise<BalanceValidation | null> {
    const y = BalanceFreezeService.normYear(year);
    if (!y) return null;
    // Filtrado en memoria: la tabla es pequeña (histórico de certificaciones)
    // y evita SQL crudo sobre JSON que no es portable entre PG y SQLite.
    const all = await this.repo.find();
    const rows = all.filter((r) => r.data?.tipo === 'CONGELADO' && String(r.data?.year ?? '') === y);
    const ent = entidad ? String(entidad).trim().toLowerCase() : null;
    return (
      rows.find((r) => {
        const rEnt = r.data?.entidad ? String(r.data.entidad).trim().toLowerCase() : null;
        // Un congelado sin entidad alcanza a todas las entidades del año.
        if (!rEnt || !ent) return true;
        return ent === rEnt;
      }) ?? null
    );
  }

  async isFrozen(year?: string | null, entidad?: string | null): Promise<boolean> {
    return (await this.findFrozen(year, entidad)) != null;
  }

  /** Lanza error si el balance del año/entidad está congelado. */
  async assertNotFrozen(year?: string | null, entidad?: string | null): Promise<void> {
    const frozen = await this.findFrozen(year, entidad);
    if (frozen) {
      throw new Error(
        `El balance ${frozen.data?.year ?? ''}` +
          (frozen.data?.entidad ? ` de ${frozen.data.entidad}` : '') +
          ' está congelado tras su certificación (RF-BAL-14); descongélelo para modificarlo',
      );
    }
  }

  /** Congela el balance del año/entidad: impide create/update/remove posteriores. */
  async freeze(
    year: string,
    entidad?: string | null,
    motivo?: string | null,
  ): Promise<{ frozen: boolean; year: string; entidad: string | null }> {
    const y = BalanceFreezeService.normYear(year);
    if (!y) throw new Error('year inválido (yyyy)');
    if (await this.isFrozen(y, entidad)) {
      throw new Error(`El balance ${y} ya está congelado`);
    }
    const rec = this.repo.create({
      data: {
        year: y,
        entidad: entidad ?? null,
        tipo: 'CONGELADO',
        congelado: true,
        motivo: motivo ?? 'Balance certificado (RF-BAL-14)',
        frozenAt: new Date().toISOString(),
      },
    });
    await this.repo.save(rec);
    return { frozen: true, year: y, entidad: entidad ?? null };
  }

  /** Descongela el balance del año/entidad para permitir correcciones. */
  async unfreeze(
    year: string,
    entidad?: string | null,
  ): Promise<{ frozen: boolean; year: string; entidad: string | null }> {
    const y = BalanceFreezeService.normYear(year);
    const frozen = await this.findFrozen(y, entidad);
    if (!frozen) throw new Error(`El balance ${y} no está congelado`);
    frozen.data = {
      ...(frozen.data ?? {}),
      congelado: false,
      tipo: 'CONGELADO_ANULADO',
      unfrozenAt: new Date().toISOString(),
    };
    await this.repo.save(frozen);
    return { frozen: false, year: y, entidad: entidad ?? null };
  }
}
