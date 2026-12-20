import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { TaxRule } from './tax-rule.entity';

@Injectable()
export class TaxRuleService extends PaginatedCrudService<TaxRule> {
  constructor(@InjectRepository(TaxRule) repo: Repository<TaxRule>) {
    super(repo, 'taxRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
