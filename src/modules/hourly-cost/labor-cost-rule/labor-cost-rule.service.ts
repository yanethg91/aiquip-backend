import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { LaborCostRule } from './labor-cost-rule.entity';

@Injectable()
export class LaborCostRuleService extends PaginatedCrudService<LaborCostRule> {
  constructor(@InjectRepository(LaborCostRule) repo: Repository<LaborCostRule>) {
    super(repo, 'laborCostRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
