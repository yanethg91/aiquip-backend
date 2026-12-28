import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceModel2 } from './balance-model2.entity';
import { CausalTiempos, assertCausalesValidas } from '../../../common/enums/tiempos.enums';

/**
 * RF-BAL-06: desagregación del FHE plan por causales de tiempos no efectivos.
 *
 * Convención de payload (compatibilidad hacia atrás): data.fhePlan =
 * [{ causal, valor }] con causal ∈ CausalTiempos (RG, MTO, TRAS, ORG, OTROS).
 * Registros antiguos sin data.fhePlan siguen aceptándose.
 */
@Injectable()
export class BalanceModel2Service extends PaginatedCrudService<BalanceModel2> {
  constructor(@InjectRepository(BalanceModel2) repo: Repository<BalanceModel2>) {
    super(repo, 'balanceModel2');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  private static validarFhePlan(data: any): void {
    if (!data || typeof data !== 'object' || data.fhePlan == null) return;
    assertCausalesValidas(data.fhePlan, 'fhePlan');
    for (const item of data.fhePlan) {
      const valor = Number(item?.valor ?? 0);
      if (isNaN(valor) || valor < 0 || valor > 1) {
        throw new Error(`fhePlan: valor de la causal "${item?.causal}" debe estar entre 0 y 1`);
      }
    }
  }

  async createWithValidation(input: any): Promise<BalanceModel2> {
    BalanceModel2Service.validarFhePlan(input?.data);
    return this.create(input);
  }

  async updateWithValidation(input: any): Promise<BalanceModel2> {
    BalanceModel2Service.validarFhePlan(input?.data);
    return this.update(input);
  }

  /** RF-BAL-06: FHE plan desagregado por causales para un año (agregado). */
  async fhePlanCausales(year: string): Promise<{ year: string; causales: { causal: CausalTiempos; valor: number }[] }> {
    const y = String(parseInt(year, 10));
    const records = await this.repo
      .createQueryBuilder('balanceModel2')
      .where("balanceModel2.data->>'year' = :year", { year: y })
      .getMany();
    const acc = new Map<CausalTiempos, number>();
    for (const rec of records) {
      const plan = rec.data?.fhePlan;
      if (!Array.isArray(plan)) continue;
      for (const item of plan) {
        const causal = String(item?.causal ?? '').toUpperCase() as CausalTiempos;
        acc.set(causal, (acc.get(causal) ?? 0) + (Number(item?.valor ?? 0) || 0));
      }
    }
    return {
      year: y,
      causales: [...acc.entries()].map(([causal, valor]) => ({
        causal,
        valor: Math.round(valor * 10000) / 10000,
      })),
    };
  }
}
