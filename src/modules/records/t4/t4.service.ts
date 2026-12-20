import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { T4 } from './t4.entity';

@Injectable()
export class T4Service extends PaginatedCrudService<T4> {
  constructor(@InjectRepository(T4) repo: Repository<T4>) {
    super(repo, 't4');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
