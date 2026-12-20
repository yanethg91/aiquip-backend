import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceModel2 } from './balance-model2.entity';

@Injectable()
export class BalanceModel2Service extends PaginatedCrudService<BalanceModel2> {
  constructor(@InjectRepository(BalanceModel2) repo: Repository<BalanceModel2>) {
    super(repo, 'balanceModel2');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
