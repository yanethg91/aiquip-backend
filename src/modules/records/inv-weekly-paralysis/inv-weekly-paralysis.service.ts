import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvWeeklyParalysis } from './inv-weekly-paralysis.entity';

@Injectable()
export class InvWeeklyParalysisService extends PaginatedCrudService<InvWeeklyParalysis> {
  constructor(@InjectRepository(InvWeeklyParalysis) repo: Repository<InvWeeklyParalysis>) {
    super(repo, 'invWeeklyParalysis');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
