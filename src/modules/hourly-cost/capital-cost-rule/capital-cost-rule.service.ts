import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { CapitalCostRule } from './capital-cost-rule.entity';

@Injectable()
export class CapitalCostRuleService extends PaginatedCrudService<CapitalCostRule> {
  constructor(@InjectRepository(CapitalCostRule) repo: Repository<CapitalCostRule>) {
    super(repo, 'capitalCostRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
