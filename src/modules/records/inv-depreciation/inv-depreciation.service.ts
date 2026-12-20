import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { InvDepreciation } from './inv-depreciation.entity';

@Injectable()
export class InvDepreciationService extends PaginatedCrudService<InvDepreciation> {
  constructor(@InjectRepository(InvDepreciation) repo: Repository<InvDepreciation>) {
    super(repo, 'invDepreciation');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
