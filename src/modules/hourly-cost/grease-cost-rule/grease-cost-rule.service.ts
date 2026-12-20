import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { GreaseCostRule } from './grease-cost-rule.entity';

@Injectable()
export class GreaseCostRuleService extends PaginatedCrudService<GreaseCostRule> {
  constructor(@InjectRepository(GreaseCostRule) repo: Repository<GreaseCostRule>) {
    super(repo, 'greaseCostRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
