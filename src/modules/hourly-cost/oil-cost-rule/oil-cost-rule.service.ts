import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { OilCostRule } from './oil-cost-rule.entity';

@Injectable()
export class OilCostRuleService extends PaginatedCrudService<OilCostRule> {
  constructor(@InjectRepository(OilCostRule) repo: Repository<OilCostRule>) {
    super(repo, 'oilCostRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
