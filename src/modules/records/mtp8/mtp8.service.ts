import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaginatedCrudService } from '../../../common/types/paginated-crud.service';
import { PaginateDTO } from '../../../common/dto/paginate.dto';
import { Mtp8 } from './mtp8.entity';

@Injectable()
export class Mtp8Service extends PaginatedCrudService<Mtp8> {
  constructor(@InjectRepository(Mtp8) repo: Repository<Mtp8>) {
    super(repo, 'mtp8');
  }

  async findPaginated(dto?: PaginateDTO) {
    return this.findAllPagination(dto);
  }
}
