import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceC39 } from './balance-c39.entity';
import { BalanceFreezeService } from '../balance-calculations/balance-freeze.service';

/**
 * RF-BAL-13: CRUD del balance tecnológico C-39-03.
 * RF-BAL-14: create/update/remove se rechazan si el balance del año/entidad
 * del registro está congelado tras su certificación.
 */
@Injectable()
export class BalanceC39Service extends PaginatedCrudService<BalanceC39> {
  constructor(
    @InjectRepository(BalanceC39) repo: Repository<BalanceC39>,
    private readonly freeze: BalanceFreezeService,
  ) {
    super(repo, 'balanceC39');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }

  async create(input: Partial<BalanceC39>): Promise<BalanceC39> {
    await this.freeze.assertNotFrozen((input as any)?.data?.year, (input as any)?.data?.entidad);
    return super.create(input);
  }

  async update(input: any): Promise<BalanceC39> {
    await this.assertNotFrozenById(input?.id, input?.data);
    return super.update(input);
  }

  async remove(ids: any[]): Promise<boolean> {
    await this.assertNotFrozenIds(ids);
    return super.remove(ids);
  }

  private async assertNotFrozenById(id: any, data: any): Promise<void> {
    if (id) {
      const rec = await (this.repo as Repository<BalanceC39>).findOneBy({ id });
      if (rec) await this.freeze.assertNotFrozen(rec.data?.year, rec.data?.entidad);
    }
    await this.freeze.assertNotFrozen(data?.year, data?.entidad);
  }

  private async assertNotFrozenIds(ids: any[]): Promise<void> {
    const rows = await (this.repo as Repository<BalanceC39>).find({ where: { id: In(ids) } });
    for (const r of rows) await this.freeze.assertNotFrozen(r.data?.year, r.data?.entidad);
  }
}
