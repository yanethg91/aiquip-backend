import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { RepairRule } from './repair-rule.entity';

@Injectable()
export class RepairRuleService extends PaginatedCrudService<RepairRule> {
  constructor(@InjectRepository(RepairRule) repo: Repository<RepairRule>) {
    super(repo, 'repairRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
