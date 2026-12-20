import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { UtilizationC34 } from './utilization-c34.entity';

@Injectable()
export class UtilizationC34Service extends PaginatedCrudService<UtilizationC34> {
  constructor(@InjectRepository(UtilizationC34) repo: Repository<UtilizationC34>) {
    super(repo, 'utilizationC34');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
