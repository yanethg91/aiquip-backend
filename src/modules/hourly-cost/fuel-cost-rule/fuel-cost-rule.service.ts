import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { FuelCostRule } from './fuel-cost-rule.entity';

@Injectable()
export class FuelCostRuleService extends PaginatedCrudService<FuelCostRule> {
  constructor(@InjectRepository(FuelCostRule) repo: Repository<FuelCostRule>) {
    super(repo, 'fuelCostRule');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
