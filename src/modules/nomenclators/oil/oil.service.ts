import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Oil } from './oil.entity';

@Injectable()
export class OilService extends PaginatedCrudService<Oil> {
  constructor(@InjectRepository(Oil) repo: Repository<Oil>) {
    super(repo, 'oil');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
