import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { CurrentSituation } from './current-situation.entity';

@Injectable()
export class CurrentSituationService extends PaginatedCrudService<CurrentSituation> {
  constructor(@InjectRepository(CurrentSituation) repo: Repository<CurrentSituation>) {
    super(repo, 'currentSituation');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
