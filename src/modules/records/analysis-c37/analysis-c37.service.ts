import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { AnalysisC37 } from './analysis-c37.entity';

@Injectable()
export class AnalysisC37Service extends PaginatedCrudService<AnalysisC37> {
  constructor(@InjectRepository(AnalysisC37) repo: Repository<AnalysisC37>) {
    super(repo, 'analysisC37');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
