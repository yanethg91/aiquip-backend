import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Province } from './province.entity';

@Injectable()
export class ProvinceService extends PaginatedCrudService<Province> {
  constructor(@InjectRepository(Province) repo: Repository<Province>) {
    super(repo, 'province');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
