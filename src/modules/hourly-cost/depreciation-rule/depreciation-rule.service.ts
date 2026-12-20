import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { DepreciationRule } from './depreciation-rule.entity';

@Injectable()
export class DepreciationRuleService extends PaginatedCrudService<DepreciationRule> {
  constructor(@InjectRepository(DepreciationRule) repo: Repository<DepreciationRule>) {
    super(repo, 'depreciationRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
