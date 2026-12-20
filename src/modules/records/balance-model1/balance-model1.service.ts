import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceModel1 } from './balance-model1.entity';

@Injectable()
export class BalanceModel1Service extends PaginatedCrudService<BalanceModel1> {
  constructor(@InjectRepository(BalanceModel1) repo: Repository<BalanceModel1>) {
    super(repo, 'balanceModel1');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
