import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InsuranceRate } from './insurance-rate.entity';

@Injectable()
export class InsuranceRateService extends PaginatedCrudService<InsuranceRate> {
  constructor(@InjectRepository(InsuranceRate) repo: Repository<InsuranceRate>) {
    super(repo, 'insuranceRate');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
