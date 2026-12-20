import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { BalanceC39 } from './balance-c39.entity';

@Injectable()
export class BalanceC39Service extends PaginatedCrudService<BalanceC39> {
  constructor(@InjectRepository(BalanceC39) repo: Repository<BalanceC39>) {
    super(repo, 'balanceC39');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
