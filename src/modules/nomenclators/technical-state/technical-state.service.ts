import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { TechnicalState } from './technical-state.entity';

@Injectable()
export class TechnicalStateService extends PaginatedCrudService<TechnicalState> {
  constructor(@InjectRepository(TechnicalState) repo: Repository<TechnicalState>) {
    super(repo, 'technicalState');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
