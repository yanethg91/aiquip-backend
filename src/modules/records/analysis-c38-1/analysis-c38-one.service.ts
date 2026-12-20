import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { AnalysisC38One } from './analysis-c38-one.entity';

@Injectable()
export class AnalysisC38OneService extends PaginatedCrudService<AnalysisC38One> {
  constructor(@InjectRepository(AnalysisC38One) repo: Repository<AnalysisC38One>) {
    super(repo, 'analysisC38One');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
