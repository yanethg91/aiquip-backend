import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { DowngradeComponentState } from './downgrade-component-state.entity';

@Injectable()
export class DowngradeComponentStateService extends PaginatedCrudService<DowngradeComponentState> {
  constructor(@InjectRepository(DowngradeComponentState) repo: Repository<DowngradeComponentState>) {
    super(repo, 'downgradeComponentState');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
