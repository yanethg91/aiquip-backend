import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { ReportConfig } from './report-config.entity';

@Injectable()
export class ReportConfigService extends PaginatedCrudService<ReportConfig> {
  constructor(@InjectRepository(ReportConfig) repo: Repository<ReportConfig>) {
    super(repo, 'reportConfig');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
