import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceModel1 } from './balance-model1.entity';
import { BalanceFreezeService } from '../balance-calculations/balance-freeze.service';

/**
 * RF-BAL-11: CRUD del Modelo 1 del balance anual (C-39-01 capacidad real).
 * RF-BAL-14: create/update/remove se rechazan si el balance del año/entidad
 * del registro está congelado tras su certificación.
 */
@Injectable()
export class BalanceModel1Service extends PaginatedCrudService<BalanceModel1> {
  constructor(
    @InjectRepository(BalanceModel1) repo: Repository<BalanceModel1>,
    private readonly freeze: BalanceFreezeService,
  ) {
    super(repo, 'balanceModel1');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  async create(input: Partial<BalanceModel1>): Promise<BalanceModel1> {
    await this.freeze.assertNotFrozen((input as any)?.data?.year, (input as any)?.data?.entidad);
    return super.create(input);
  }

  async update(input: any): Promise<BalanceModel1> {
    await this.assertNotFrozenById(input?.id, input?.data);
    return super.update(input);
  }

  async remove(ids: any[]): Promise<boolean> {
    await this.assertNotFrozenIds(ids);
    return super.remove(ids);
  }

  private async assertNotFrozenById(id: any, data: any): Promise<void> {
    if (id) {
      const rec = await (this.repo as Repository<BalanceModel1>).findOneBy({ id });
      if (rec) await this.freeze.assertNotFrozen(rec.data?.year, rec.data?.entidad);
    }
    await this.freeze.assertNotFrozen(data?.year, data?.entidad);
  }

  private async assertNotFrozenIds(ids: any[]): Promise<void> {
    const rows = await (this.repo as Repository<BalanceModel1>).find({ where: { id: In(ids) } });
    for (const r of rows) await this.freeze.assertNotFrozen(r.data?.year, r.data?.entidad);
  }
}
