import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { AnalysisC35 } from './analysis-c35.entity';

@Injectable()
export class AnalysisC35Service extends PaginatedCrudService<AnalysisC35> {
  constructor(@InjectRepository(AnalysisC35) repo: Repository<AnalysisC35>) {
    super(repo, 'analysisC35');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
