import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp10 } from './mtp10.entity';

@Injectable()
export class Mtp10Service extends PaginatedCrudService<Mtp10> {
  constructor(@InjectRepository(Mtp10) repo: Repository<Mtp10>) {
    super(repo, 'mtp10');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
