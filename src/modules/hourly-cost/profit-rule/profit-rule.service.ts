import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { ProfitRule } from './profit-rule.entity';

@Injectable()
export class ProfitRuleService extends PaginatedCrudService<ProfitRule> {
  constructor(@InjectRepository(ProfitRule) repo: Repository<ProfitRule>) {
    super(repo, 'profitRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
