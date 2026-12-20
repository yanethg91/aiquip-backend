import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { AnalysisC38Two } from './analysis-c38-two.entity';

@Injectable()
export class AnalysisC38TwoService extends PaginatedCrudService<AnalysisC38Two> {
  constructor(@InjectRepository(AnalysisC38Two) repo: Repository<AnalysisC38Two>) {
    super(repo, 'analysisC38Two');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
