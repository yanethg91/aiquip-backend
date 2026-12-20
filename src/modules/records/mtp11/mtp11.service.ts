import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp11 } from './mtp11.entity';

@Injectable()
export class Mtp11Service extends PaginatedCrudService<Mtp11> {
  constructor(@InjectRepository(Mtp11) repo: Repository<Mtp11>) {
    super(repo, 'mtp11');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
