import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { IndicatorDashboard } from './indicator-dashboard.entity';

@Injectable()
export class IndicatorDashboardService extends PaginatedCrudService<IndicatorDashboard> {
  constructor(@InjectRepository(IndicatorDashboard) repo: Repository<IndicatorDashboard>) {
    super(repo, 'indicatorDashboard');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
